<#
.SYNOPSIS
    Build and deploy DeutschFlow AI to a connected Android device.

.DESCRIPTION
    Full pipeline: Vite production build -> Capacitor sync -> Gradle APK -> adb install -> launch.

.PARAMETER BuildType
    "debug" (default) or "release".
    Release builds require signing keys configured in android/app/build.gradle.

.PARAMETER BuildMode
    "development" or "production". Controls which Vite env mode is used for the web bundle.

.PARAMETER SkipWebBuild
    Skip the Vite build step and reuse the last dist/ output.

.PARAMETER NoLaunch
    Install the APK but do not automatically launch the app.

.PARAMETER Logcat
    Stream filtered logcat output after launching (Ctrl+C to stop).

.EXAMPLE
    .\deploy-android.ps1
    .\deploy-android.ps1 -BuildType release
    .\deploy-android.ps1 -SkipWebBuild -Logcat
#>
param(
    [ValidateSet("debug", "release")]
    [string]$BuildType = "debug",

    [ValidateSet("development", "production")]
    [string]$BuildMode = "production",

    [switch]$SkipWebBuild,
    [switch]$NoLaunch,
    [switch]$Logcat
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$PROJECT = $PSScriptRoot
$APP_ID  = "com.deutschflow.ai"

# ---- helpers -----------------------------------------------------------------

function Step { param($msg) Write-Host "" ; Write-Host "  >> $msg" -ForegroundColor Cyan }
function OK   { param($msg) Write-Host "  [ok] $msg" -ForegroundColor Green }
function Info { param($msg) Write-Host "       $msg" -ForegroundColor DarkGray }
function Warn { param($msg) Write-Host "  [!] $msg" -ForegroundColor Yellow }
function Fail {
    param($msg)
    Write-Host ""
    Write-Host "  [FAIL] $msg" -ForegroundColor Red
    Write-Host ""
    exit 1
}

Write-Host ""
Write-Host "  DeutschFlow AI -- Android Deploy" -ForegroundColor White
Write-Host "  Build type : $BuildType" -ForegroundColor DarkGray
Write-Host "  Build mode : $BuildMode" -ForegroundColor DarkGray
Write-Host "  Project    : $PROJECT" -ForegroundColor DarkGray

# ---- 1. Locate Android SDK ---------------------------------------------------

$SdkDir = $null
$localPropsPath = Join-Path $PROJECT "android\local.properties"

if (Test-Path $localPropsPath) {
    foreach ($line in Get-Content $localPropsPath) {
        if ($line -match '^sdk\.dir=(.+)') {
            # Java properties escaping: \: => :  and  \\ => \
            $SdkDir = ($Matches[1] -replace '\\:', ':') -replace '\\\\', '\'
            break
        }
    }
}

if (-not $SdkDir -or -not (Test-Path $SdkDir)) {
    $SdkDir = Join-Path $env:LOCALAPPDATA "Android\Sdk"
}
if (-not (Test-Path $SdkDir)) {
    Fail "Android SDK not found. Set sdk.dir in android/local.properties."
}

$ADB = Join-Path $SdkDir "platform-tools\adb.exe"
if (-not (Test-Path $ADB)) {
    Fail "adb.exe not found at: $ADB`n       Install Android SDK Platform-Tools via Android Studio -> SDK Manager."
}
Info "SDK -> $SdkDir"
Info "adb -> $ADB"

# ---- 2. Locate Java (for Gradle) --------------------------------------------

if (-not $env:JAVA_HOME -or -not (Test-Path (Join-Path $env:JAVA_HOME "bin\java.exe"))) {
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
                break
            }
        }
        if ($env:JAVA_HOME) { break }
    }
}
if (-not $env:JAVA_HOME -or -not (Test-Path (Join-Path $env:JAVA_HOME "bin\java.exe"))) {
    Fail "JAVA_HOME not set and no JDK found. Install Android Studio (includes JBR) or JDK 17+."
}
Info "Java -> $env:JAVA_HOME"

# ---- 3. Check connected device ----------------------------------------------

Step "Checking connected Android device(s)"

$allDeviceLines = & $ADB devices 2>&1
$authorised   = $allDeviceLines | Where-Object { $_ -match "^\S+\s+device$" }
$unauthorised = $allDeviceLines | Where-Object { $_ -match "^\S+\s+unauthorized$" }

if ($unauthorised) {
    Warn "$(@($unauthorised).Count) device(s) unauthorised -- tap 'Allow' on the USB debugging dialog."
}
if (-not $authorised) {
    Fail "No authorised Android device found.`n`n  Checklist:`n  1. USB cable connected`n  2. USB Debugging ON  (Settings -> Developer Options -> USB Debugging)`n  3. Tap 'Allow' on the debugging popup on the device`n  4. Run: adb devices"
}

foreach ($line in $authorised) {
    $serial  = ($line -split "\s+")[0]
    $model   = (& $ADB -s $serial shell getprop ro.product.model          2>&1) -join "" -replace "\r|\n",""
    $android = (& $ADB -s $serial shell getprop ro.build.version.release  2>&1) -join "" -replace "\r|\n",""
    $arch    = (& $ADB -s $serial shell getprop ro.product.cpu.abi        2>&1) -join "" -replace "\r|\n",""
    OK "$model  (Android $android / $arch / $serial)"
}

$deviceCount = @($authorised).Count
if ($deviceCount -gt 1) {
    Info "Multiple devices found -- deploying to first device"
}

# ---- 4. Web build (Vite) ----------------------------------------------------

Set-Location $PROJECT

if ($SkipWebBuild) {
    if (-not (Test-Path "dist\index.html")) {
        Fail "No dist/ found. Run without -SkipWebBuild to produce a fresh build."
    }
    Warn "Skipping web build -- reusing existing dist/"
} else {
    Step "Building web bundle  (Vite $BuildMode)"
    $t = [System.Diagnostics.Stopwatch]::StartNew()
    $buildScript = if ($BuildMode -eq "development") { "build:dev" } else { "build:prod" }
    npm run $buildScript
    if ($LASTEXITCODE -ne 0) { Fail "Vite build failed -- check output above." }
    $t.Stop()
    $distKB = [math]::Round((Get-ChildItem "dist" -Recurse | Measure-Object -Property Length -Sum).Sum / 1KB)
    OK "Built in $([math]::Round($t.Elapsed.TotalSeconds,1))s  ->  dist/  ($distKB KB)"
}

# ---- 5. Capacitor sync ------------------------------------------------------

Step "Syncing Capacitor -> Android"
npx cap sync android
if ($LASTEXITCODE -ne 0) { Fail "Capacitor sync failed." }
OK "Capacitor synced"

# ---- 6. Gradle build --------------------------------------------------------

$gradleTask = if ($BuildType -eq "release") { "assembleRelease" } else { "assembleDebug" }

Step "Gradle: $gradleTask"
$t = [System.Diagnostics.Stopwatch]::StartNew()
Set-Location "$PROJECT\android"
.\gradlew.bat $gradleTask --quiet
$gradleExit = $LASTEXITCODE
Set-Location $PROJECT
if ($gradleExit -ne 0) {
    Fail "Gradle build failed. Run with full output:`n  cd android && .\\gradlew.bat $gradleTask"
}
$t.Stop()

# Find APK (handles both debug and release naming)
$apkDir = "android\app\build\outputs\apk\$BuildType"
$APK = Get-ChildItem $apkDir -Filter "*.apk" -ErrorAction SilentlyContinue |
       Sort-Object LastWriteTime -Descending |
       Select-Object -First 1

if (-not $APK) { Fail "APK not found in $apkDir after build." }

$apkMB = [math]::Round($APK.Length / 1MB, 1)
OK "Built in $([math]::Round($t.Elapsed.TotalSeconds,1))s  ->  $($APK.Name)  ($apkMB MB)"

# ---- 7. Install APK ---------------------------------------------------------

Step "Installing APK on device"
& $ADB install -r $APK.FullName
if ($LASTEXITCODE -ne 0) { Fail "APK install failed -- see adb output above." }
OK "Installed -> $APP_ID"

# ---- 8. Launch app ----------------------------------------------------------

if (-not $NoLaunch) {
    Step "Launching app"
    & $ADB shell am start -n "$APP_ID/$APP_ID.MainActivity" 2>&1 | Out-Null
    if ($LASTEXITCODE -ne 0) {
        Warn "Launch failed -- open the app manually on the device."
    } else {
        OK "App launched"
    }
}

# ---- Summary ----------------------------------------------------------------

Write-Host ""
Write-Host "  ========================================" -ForegroundColor DarkGreen
Write-Host "  Deploy complete" -ForegroundColor Green
Write-Host "  Build : $BuildType" -ForegroundColor DarkGreen
Write-Host "  Mode  : $BuildMode" -ForegroundColor DarkGreen
Write-Host "  APK   : $($APK.Name)" -ForegroundColor DarkGreen
Write-Host "  App   : $APP_ID" -ForegroundColor DarkGreen
Write-Host "  ========================================" -ForegroundColor DarkGreen
Write-Host ""

# ---- 9. Logcat (optional) ---------------------------------------------------

if ($Logcat) {
    Write-Host "  Streaming logcat for $APP_ID  (Ctrl+C to stop)" -ForegroundColor Cyan
    Write-Host ""
    # Clear stale logs then stream by PID
    & $ADB logcat -c
    $appPid = (& $ADB shell pidof $APP_ID 2>&1) -join "" -replace "\r|\n",""
    if ($appPid) {
        & $ADB logcat --pid=$appPid -v time 2>&1
    } else {
        & $ADB logcat -v time 2>&1
    }
}
