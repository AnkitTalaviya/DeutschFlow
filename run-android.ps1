param(
    [ValidateSet("development", "production")]
    [string]$BuildMode = "development",

    [ValidateSet("debug", "release")]
    [string]$BuildType = "debug",

    [switch]$SkipWebBuild,
    [switch]$NoLaunch,
    [switch]$Logcat
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$PROJECT = $PSScriptRoot
$APP_ID = "com.deutschflow.ai"

function Step { param($msg) Write-Host ""; Write-Host "  >> $msg" -ForegroundColor Cyan }
function OK { param($msg) Write-Host "  [ok] $msg" -ForegroundColor Green }
function Warn { param($msg) Write-Host "  [!] $msg" -ForegroundColor Yellow }
function Fail {
    param($msg)
    Write-Host ""
    Write-Host "  [FAIL] $msg" -ForegroundColor Red
    Write-Host ""
    exit 1
}

function Resolve-AndroidSdk {
    $localPropsPath = Join-Path $PROJECT "android\local.properties"

    if (Test-Path $localPropsPath) {
        foreach ($line in Get-Content $localPropsPath) {
            if ($line -match '^sdk\.dir=(.+)') {
                $sdk = ($Matches[1] -replace '\\:', ':') -replace '\\\\', '\'
                if (Test-Path $sdk) { return $sdk }
            }
        }
    }

    $fallback = Join-Path $env:LOCALAPPDATA "Android\Sdk"
    if (Test-Path $fallback) { return $fallback }

    return $null
}

function Ensure-JavaHome {
    if ($env:JAVA_HOME -and (Test-Path (Join-Path $env:JAVA_HOME "bin\java.exe"))) {
        return
    }

    $candidates = @(
        "C:\Program Files\Android\Android Studio\jbr",
        "C:\Program Files\Android\Android Studio\jre",
        "C:\Program Files\Java\jdk-21",
        "C:\Program Files\Java\jdk-17",
        "C:\Program Files\Eclipse Adoptium\jdk-21*",
        "C:\Program Files\Microsoft\jdk-21*"
    )

    foreach ($pattern in $candidates) {
        $hits = Resolve-Path $pattern -ErrorAction SilentlyContinue
        foreach ($hit in $hits) {
            if (Test-Path (Join-Path $hit.Path "bin\java.exe")) {
                $env:JAVA_HOME = $hit.Path
                return
            }
        }
    }

    Fail "JAVA_HOME is not set and no JDK was found. Install Android Studio or set JAVA_HOME."
}

Write-Host ""
Write-Host "  DeutschFlow AI -- Android Run" -ForegroundColor White
Write-Host "  Build mode : $BuildMode" -ForegroundColor DarkGray
Write-Host "  Build type : $BuildType" -ForegroundColor DarkGray

$SdkDir = Resolve-AndroidSdk
if (-not $SdkDir) { Fail "Android SDK not found. Set sdk.dir in android/local.properties." }

$ADB = Join-Path $SdkDir "platform-tools\adb.exe"
if (-not (Test-Path $ADB)) { Fail "adb.exe not found at $ADB" }

Ensure-JavaHome
Write-Host "  SDK        : $SdkDir" -ForegroundColor DarkGray
Write-Host "  Java       : $env:JAVA_HOME" -ForegroundColor DarkGray

Step "Checking connected Android device"
# Run adb devices with ErrorActionPreference relaxed — adb writes daemon startup
# messages to stderr which PowerShell 5.1 wraps as NativeCommandError objects.
$prev = $ErrorActionPreference
$ErrorActionPreference = "Continue"
$deviceLines = & $ADB devices 2>&1
$ErrorActionPreference = $prev
# Filter to actual device/unauthorized lines (ignore daemon messages and header)
$devices      = $deviceLines | Where-Object { $_ -is [string] -and $_ -match "^\S+\s+device$" }
$unauthorized = $deviceLines | Where-Object { $_ -is [string] -and $_ -match "^\S+\s+unauthorized$" }

if ($unauthorized) {
    Warn "A connected device is unauthorized. Tap Allow on the USB debugging dialog."
}

if (-not $devices) {
    Fail "No authorized device found. Enable USB debugging, connect the device, and run adb devices."
}

OK "Device found"

Set-Location $PROJECT

if ($SkipWebBuild) {
    if (-not (Test-Path "dist\index.html")) {
        Fail "No dist/ found. Run without -SkipWebBuild first."
    }
    Warn "Skipping web build."
} else {
    Step "Building web bundle ($BuildMode)"
    $buildScript = if ($BuildMode -eq "production") { "build:prod" } else { "build:dev" }
    npm run $buildScript
    if ($LASTEXITCODE -ne 0) { Fail "Web build failed." }
}

Step "Syncing Capacitor Android"
npx cap sync android
if ($LASTEXITCODE -ne 0) { Fail "Capacitor sync failed." }

$gradleTask = if ($BuildType -eq "release") { "assembleRelease" } else { "assembleDebug" }

Step "Building APK ($gradleTask)"
Set-Location "$PROJECT\android"
.\gradlew.bat $gradleTask
$gradleExit = $LASTEXITCODE
Set-Location $PROJECT
if ($gradleExit -ne 0) { Fail "Gradle build failed." }

$apkDir = Join-Path $PROJECT "android\app\build\outputs\apk\$BuildType"
$APK = Get-ChildItem $apkDir -Filter "*.apk" -ErrorAction SilentlyContinue |
    Sort-Object LastWriteTime -Descending |
    Select-Object -First 1

if (-not $APK) { Fail "APK not found in $apkDir." }

Step "Installing APK"
& $ADB install -r $APK.FullName
if ($LASTEXITCODE -ne 0) {
    if ($BuildType -eq "release") {
        Fail "Install failed. Release APKs must be signed before installing on a device."
    }
    Fail "Install failed."
}
OK "Installed $($APK.Name)"

if (-not $NoLaunch) {
    Step "Launching app"
    & $ADB shell am start -n "$APP_ID/$APP_ID.MainActivity" 2>&1 | Out-Null
    if ($LASTEXITCODE -ne 0) {
        Warn "Launch failed. Open the app manually on the device."
    } else {
        OK "App launched"
    }
}

if ($Logcat) {
    Write-Host ""
    Write-Host "  Streaming logcat for $APP_ID (Ctrl+C to stop)" -ForegroundColor Cyan
    & $ADB logcat -c
    $appPid = (& $ADB shell pidof $APP_ID 2>&1) -join "" -replace "\r|\n",""
    if ($appPid) {
        & $ADB logcat --pid=$appPid -v time 2>&1
    } else {
        & $ADB logcat -v time 2>&1
    }
}

Write-Host ""
Write-Host "  Done. DeutschFlow AI is running on your Android device." -ForegroundColor Green
