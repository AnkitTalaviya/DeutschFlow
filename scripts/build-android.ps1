param(
    [ValidateSet("debug", "release")]
    [string]$BuildType = "debug",

    [ValidateSet("development", "production")]
    [string]$BuildMode = "development",

    [switch]$SkipWebBuild
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$PROJECT = Split-Path -Parent $PSScriptRoot

function Step { param($msg) Write-Host ""; Write-Host "  >> $msg" -ForegroundColor Cyan }
function OK { param($msg) Write-Host "  [ok] $msg" -ForegroundColor Green }
function Fail {
    param($msg)
    Write-Host ""
    Write-Host "  [FAIL] $msg" -ForegroundColor Red
    Write-Host ""
    exit 1
}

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
            $java = Join-Path $hit.Path "bin\java.exe"
            if (Test-Path $java) {
                $env:JAVA_HOME = $hit.Path
                break
            }
        }
        if ($env:JAVA_HOME) { break }
    }
}

if (-not $env:JAVA_HOME -or -not (Test-Path (Join-Path $env:JAVA_HOME "bin\java.exe"))) {
    Fail "JAVA_HOME is not set and no JDK was found. Install Android Studio or set JAVA_HOME."
}

Set-Location $PROJECT

Write-Host ""
Write-Host "  DeutschFlow AI -- Android APK Build" -ForegroundColor White
Write-Host "  Build type : $BuildType" -ForegroundColor DarkGray
Write-Host "  Build mode : $BuildMode" -ForegroundColor DarkGray
Write-Host "  Java       : $env:JAVA_HOME" -ForegroundColor DarkGray

if ($SkipWebBuild) {
    if (-not (Test-Path "dist\index.html")) {
        Fail "No dist/ found. Run without -SkipWebBuild first."
    }
} else {
    Step "Building web bundle"
    $buildScript = if ($BuildMode -eq "production") { "build:prod" } else { "build:dev" }
    npm run $buildScript
    if ($LASTEXITCODE -ne 0) { Fail "Vite build failed." }
}

Step "Syncing Capacitor"
npx cap sync android
if ($LASTEXITCODE -ne 0) { Fail "Capacitor sync failed." }

$gradleTask = if ($BuildType -eq "release") { "assembleRelease" } else { "assembleDebug" }

Step "Gradle: $gradleTask"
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

OK "APK built: $($APK.FullName)"
