# Appwrite And Build Setup

## Environments

The app uses these public Vite variables in web and mobile bundles:

```env
VITE_APPWRITE_ENDPOINT=https://fra.cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=69f271140029d54acf58
VITE_WEB_APP_URL=http://localhost:3000
VITE_PUBLIC_APP_URL=https://deutschflow.app
VITE_MOBILE_OAUTH_CALLBACK_URL=appwrite-callback-69f271140029d54acf58://oauth
```

For a production web deployment, set `VITE_WEB_APP_URL` to the deployed origin, for example:

```env
VITE_WEB_APP_URL=https://deutschflow.example.com
```

The server-side Appwrite setup script can use either the public Vite names above or these server names:

```env
APPWRITE_ENDPOINT=https://fra.cloud.appwrite.io/v1
APPWRITE_PROJECT_ID=69f271140029d54acf58
APPWRITE_API_KEY=your_appwrite_api_key
```

## Appwrite Console

Register these platforms in Appwrite:

- Web platform: `localhost`
- Web platform: your production web hostname, if you deploy a web build
- Android platform: `com.deutschflow.ai`
- iOS platform: `com.deutschflow.ai` when you add/run the iOS project

For Google OAuth, enable Google under Auth settings and copy Appwrite's provider redirect URL into the Google Cloud OAuth client.

Collection/table permissions should keep document security enabled. Add collection-level create permission for `users`, `srs_items`, `study_sessions`, `grammar_progress`, `grammar_quiz_attempts`, `phrasebook_stars`, `notifications`, `saved_stories`, and `daily_vocab`. Add read + create for `user_following` and `user_followers`.

The social discovery schema is documented in [social-discovery.md](social-discovery.md). Make sure `username_claims` exists before relying on unique username reservation.

First-time setup uses `users.onboardingCompleted`. Keep this field in Appwrite so new users always see the username, API-key, and friend-suggestion setup flow until they finish it.

Flashcards use newer optional SRS fields such as `examples`, `reviewHistory`, `dueDate`, `intervalDays`, `stability`, `difficulty`, `staticId`, and `normalizedWord`. Run `npm run setup:appwrite` after updating the script so Appwrite has those fields. The app has a legacy write fallback for older `srs_items` schemas, but the richer fields require the updated collection attributes.

## Commands

Web:

```powershell
npm run dev
npm run build:dev
npm run build:prod
```

Android:

```powershell
npm run android:run:dev
npm run android:run:prod
npm run android:apk:dev
npm run android:apk:prod
npm run deploy:dev
npm run deploy:prod
```

`android:run:dev` builds a development-mode web bundle, syncs Capacitor, builds a debug APK, installs it on the connected device, and launches it. `android:apk:prod` and `deploy:prod` build with production Vite env mode and use the Android release Gradle task.

iOS:

```bash
npm run ios:run:dev
npm run ios:run:prod
npm run ios:open:dev
npm run ios:open:prod
```

The iOS script must be run on macOS with Xcode and CocoaPods installed. `ios:run:prod` uses the production Vite env mode before syncing and running the Capacitor project.

## OAuth Redirects

The mobile app still talks to Appwrite at `VITE_APPWRITE_ENDPOINT`. For Google sign-in, Android/iOS use an app deep link callback:

```env
VITE_MOBILE_OAUTH_CALLBACK_URL=appwrite-callback-69f271140029d54acf58://oauth
```

Android is already registered for this scheme in `android/app/src/main/AndroidManifest.xml`. If you add iOS, register the same URL scheme in Xcode under App > Info > URL Types, or add `appwrite-callback-69f271140029d54acf58` to `CFBundleURLSchemes`.

For web builds, OAuth redirects to the current browser origin in development. In production builds, `VITE_WEB_APP_URL` is used when it is set.
