# DeutschFlow AI — ProGuard / R8 rules

# ── Capacitor WebView bridge ──────────────────────────────────────────────────
# Capacitor injects Java objects into the WebView; their public APIs must not
# be renamed or stripped or the JS bridge will silently break.
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keepattributes JavascriptInterface

# ── Capacitor core ────────────────────────────────────────────────────────────
-keep class com.getcapacitor.** { *; }
-keep interface com.getcapacitor.** { *; }
-dontwarn com.getcapacitor.**

# ── Capacitor plugins ─────────────────────────────────────────────────────────
-keep class com.capacitorjs.** { *; }
-keep class com.capacitor_community.** { *; }

# ── Firebase (Google Sign-In / push notifications) ───────────────────────────
-keep class com.google.firebase.** { *; }
-keep class com.google.android.gms.** { *; }
-dontwarn com.google.firebase.**
-dontwarn com.google.android.gms.**

# ── OkHttp / network stack ────────────────────────────────────────────────────
-dontwarn okhttp3.**
-dontwarn okio.**

# ── Debugging: preserve line numbers in crash reports ────────────────────────
-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile
