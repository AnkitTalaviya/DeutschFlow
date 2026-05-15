# Google Play Release

The Android package id is `com.deutschflow.ai`.

## Android Developer Identity Registration

The registration identifier is packaged at:

`android/app/src/main/assets/adi-registration.properties`

Build a signed release APK when a service asks specifically for an APK ownership verification upload:

```powershell
npm run android:apk:prod
```

## Android Developer Identity Verification

The original Android Developer Console ownership APK was signed with this fingerprint:

`A0:6B:67:49:0F:F5:E3:AA:D8:4A:AA:36:CC:DC:38:93:C8:A5:83:63:48:99:B6:4E:DA:2C:2B:ED:68:EA:2F:FA`

On this workstation, that fingerprint matches the default Android debug keystore. Use it only for package ownership verification if that is the key selected in Android Developer Console. Do not use it for Play Store releases.

## Play Release Signing

Do not commit keystores or passwords. The local Play upload key is:

`android/upload-keystore.jks`

Its Gradle config is stored in the ignored file:

`android/keystore.properties`

To recreate the config manually, use `android/keystore.properties.example` as the template:

```properties
storeFile=upload-keystore.jks
storePassword=replace-with-keystore-password
keyAlias=replace-with-key-alias
keyPassword=replace-with-key-password
```

The current local Play upload certificate fingerprint is:

`64:55:F5:0C:AE:8A:76:4B:86:4B:F4:0F:61:C2:24:6B:A9:B0:CB:BD:B5:D7:14:8C:F8:FA:DC:5D:EA:22:7B:3D`

Verify a keystore fingerprint with:

```powershell
keytool -list -v -keystore android\upload-keystore.jks -alias your-key-alias
```

## Play Store Artifact

For a normal Play Console production/internal/closed/open test upload, build the Android App Bundle:

```powershell
npm run android:aab:prod
```

Upload:

`android/app/build/outputs/bundle/release/app-release.aab`
