param(
    [ValidateSet("debug", "release")]
    [string]$BuildType = "debug",

    [ValidateSet("development", "production")]
    [string]$BuildMode = "development",

    [ValidateSet("apk", "aab")]
    [string]$Artifact = "apk",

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
function HasValue { param($value) return -not [string]::IsNullOrWhiteSpace([string]$value) }
function HasEnvSigning {
    return (HasValue $env:ANDROID_KEYSTORE_PATH) -and
        (HasValue $env:ANDROID_KEYSTORE_PASSWORD) -and
        (HasValue $env:ANDROID_KEY_ALIAS) -and
        (HasValue $env:ANDROID_KEY_PASSWORD)
}
function HasPropertiesSigning {
    $path = Join-Path $PROJECT "android\keystore.properties"
    if (-not (Test-Path $path)) { return $false }

    $props = @{}
    foreach ($line in Get-Content $path) {
        if ($line -match "^\s*(#|$)") { continue }
        $parts = $line -split "=", 2
        if ($parts.Count -eq 2) {
            $props[$parts[0].Trim()] = $parts[1].Trim()
        }
    }

    return (HasValue $props["storeFile"]) -and
        (HasValue $props["storePassword"]) -and
        (HasValue $props["keyAlias"]) -and
        (HasValue $props["keyPassword"])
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
Write-Host "  DeutschFlow AI -- Android Build" -ForegroundColor White
Write-Host "  Build type : $BuildType" -ForegroundColor DarkGray
Write-Host "  Build mode : $BuildMode" -ForegroundColor DarkGray
Write-Host "  Artifact   : $Artifact" -ForegroundColor DarkGray
Write-Host "  Java       : $env:JAVA_HOME" -ForegroundColor DarkGray

if ($BuildType -eq "release" -and -not ((HasPropertiesSigning) -or (HasEnvSigning))) {
    Fail "Release signing is not configured. Add android\keystore.properties or set ANDROID_KEYSTORE_PATH, ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS, and ANDROID_KEY_PASSWORD."
}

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

if ($Artifact -eq "aab" -and $BuildType -ne "release") {
    Fail "Android App Bundles are intended for release builds. Use -BuildType release."
}

$gradleTask = if ($Artifact -eq "aab") {
    "bundleRelease"
} elseif ($BuildType -eq "release") {
    "assembleRelease"
} else {
    "assembleDebug"
}

Step "Gradle: $gradleTask"
Set-Location "$PROJECT\android"
.\gradlew.bat $gradleTask
$gradleExit = $LASTEXITCODE
Set-Location $PROJECT
if ($gradleExit -ne 0) { Fail "Gradle build failed." }

$outputDir = if ($Artifact -eq "aab") {
    Join-Path $PROJECT "android\app\build\outputs\bundle\release"
} else {
    Join-Path $PROJECT "android\app\build\outputs\apk\$BuildType"
}
$extension = if ($Artifact -eq "aab") { "*.aab" } else { "*.apk" }
$artifactFile = Get-ChildItem $outputDir -Filter $extension -ErrorAction SilentlyContinue |
    Sort-Object LastWriteTime -Descending |
    Select-Object -First 1

if (-not $artifactFile) { Fail "$($Artifact.ToUpperInvariant()) not found in $outputDir." }

OK "$($Artifact.ToUpperInvariant()) built: $($artifactFile.FullName)"

if ($BuildType -eq "release") {
    $nativeLibDir = Join-Path $PROJECT "android\app\build\intermediates\merged_native_libs\release\mergeReleaseNativeLibs\out\lib"
    if (Test-Path $nativeLibDir) {
        $symbolsDir = Join-Path $PROJECT "android\app\build\outputs\native-debug-symbols\release"
        $symbolsZip = Join-Path $symbolsDir "native-debug-symbols.zip"
        New-Item -ItemType Directory -Force -Path $symbolsDir | Out-Null
        if (Test-Path $symbolsZip) {
            Remove-Item -LiteralPath $symbolsZip -Force
        }
        Compress-Archive -Path $nativeLibDir -DestinationPath $symbolsZip -Force
        OK "Native debug symbols built: $symbolsZip"
    }
}
