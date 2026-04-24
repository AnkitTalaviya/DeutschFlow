$ADB = "C:\Users\ankit\AppData\Local\Android\Sdk\platform-tools\adb.exe"
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
$PROJECT = $PSScriptRoot

Write-Host "Checking device..." -ForegroundColor Cyan
$devices = & $ADB devices | Select-String -Pattern "^\S+\s+device$"
if (-not $devices) {
    Write-Host "No authorized device found. Make sure:" -ForegroundColor Red
    Write-Host "  1. Device is connected via USB" -ForegroundColor Yellow
    Write-Host "  2. USB Debugging is enabled" -ForegroundColor Yellow
    Write-Host "  3. You tapped 'Allow' on the USB debugging dialog" -ForegroundColor Yellow
    exit 1
}
Write-Host "Device found." -ForegroundColor Green

Write-Host "Building web bundle..." -ForegroundColor Cyan
npm run build --prefix $PROJECT
if ($LASTEXITCODE -ne 0) { Write-Host "Web build failed." -ForegroundColor Red; exit 1 }

Write-Host "Syncing Capacitor..." -ForegroundColor Cyan
npx cap sync android --project $PROJECT
if ($LASTEXITCODE -ne 0) { Write-Host "Capacitor sync failed." -ForegroundColor Red; exit 1 }

Write-Host "Building APK..." -ForegroundColor Cyan
Set-Location "$PROJECT\android"
.\gradlew.bat assembleDebug
if ($LASTEXITCODE -ne 0) { Write-Host "Gradle build failed." -ForegroundColor Red; Set-Location $PROJECT; exit 1 }
Set-Location $PROJECT

Write-Host "Installing APK..." -ForegroundColor Cyan
& $ADB install -r "$PROJECT\android\app\build\outputs\apk\debug\app-debug.apk"
if ($LASTEXITCODE -ne 0) { Write-Host "Install failed." -ForegroundColor Red; exit 1 }

Write-Host "Launching app..." -ForegroundColor Cyan
& $ADB shell am start -n "com.deutschflow.ai/com.deutschflow.ai.MainActivity"

Write-Host "Done! App is running on your device." -ForegroundColor Green
