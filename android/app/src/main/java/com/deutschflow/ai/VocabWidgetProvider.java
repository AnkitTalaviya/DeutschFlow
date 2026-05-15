package com.deutschflow.ai;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

public class VocabWidgetProvider extends AppWidgetProvider {

    public static final String PREFS_NAME        = "DeutschFlowWidget";
    public static final String KEY_WORDS_JSON    = "wordsJson";
    public static final String KEY_INDEX         = "wordIndex";
    public static final String KEY_AUTO_ROTATE   = "autoRotate";
    public static final String KEY_STARRED_JSON  = "starredJson";

    static final String ACTION_NEXT         = "com.deutschflow.ai.WIDGET_NEXT";
    static final String ACTION_PREV         = "com.deutschflow.ai.WIDGET_PREV";
    static final String ACTION_AUTO_NEXT    = "com.deutschflow.ai.WIDGET_AUTO_NEXT";
    static final String ACTION_TOGGLE_AUTO  = "com.deutschflow.ai.WIDGET_TOGGLE_AUTO";
    static final String ACTION_TOGGLE_STAR  = "com.deutschflow.ai.WIDGET_TOGGLE_STAR";

    // ── Lifecycle ──────────────────────────────────────────────────────────────

    @Override
    public void onUpdate(Context ctx, AppWidgetManager mgr, int[] ids) {
        scheduleAutoRotate(ctx);
        for (int id : ids) updateWidget(ctx, mgr, id);
    }

    @Override
    public void onDeleted(Context ctx, int[] ids) {
        super.onDeleted(ctx, ids);
        // Cancel alarm only when the last widget instance is removed
        int[] remaining = AppWidgetManager.getInstance(ctx)
            .getAppWidgetIds(new ComponentName(ctx, VocabWidgetProvider.class));
        if (remaining.length == 0) cancelAutoRotate(ctx);
    }

    // ── Broadcast receiver ─────────────────────────────────────────────────────

    @Override
    public void onReceive(Context ctx, Intent intent) {
        super.onReceive(ctx, intent);
        String action = intent.getAction();
        if (action == null) return;

        SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);

        switch (action) {
            case ACTION_NEXT:
                advanceWord(ctx, prefs, 1);
                break;

            case ACTION_AUTO_NEXT:
                // Only advance if auto-rotate is still on
                if (prefs.getBoolean(KEY_AUTO_ROTATE, true)) advanceWord(ctx, prefs, 1);
                break;

            case ACTION_PREV:
                advanceWord(ctx, prefs, -1);
                break;

            case ACTION_TOGGLE_AUTO: {
                boolean on = prefs.getBoolean(KEY_AUTO_ROTATE, true);
                prefs.edit().putBoolean(KEY_AUTO_ROTATE, !on).apply();
                if (!on) scheduleAutoRotate(ctx); else cancelAutoRotate(ctx);
                refreshAll(ctx);
                break;
            }

            case ACTION_TOGGLE_STAR: {
                String wordsJson = prefs.getString(KEY_WORDS_JSON, "[]");
                int index = prefs.getInt(KEY_INDEX, 0);
                try {
                    JSONArray words = new JSONArray(wordsJson);
                    if (index < words.length()) {
                        JSONObject item = words.getJSONObject(index);
                        toggleStar(prefs, item.getString("word"), item.optString("translation", ""));
                    }
                } catch (Exception ignored) {}
                refreshAll(ctx);
                break;
            }
        }
    }

    // ── Helpers ────────────────────────────────────────────────────────────────

    private void advanceWord(Context ctx, SharedPreferences prefs, int dir) {
        String wordsJson = prefs.getString(KEY_WORDS_JSON, "[]");
        int index = prefs.getInt(KEY_INDEX, 0);
        try {
            JSONArray words = new JSONArray(wordsJson);
            int count = words.length();
            if (count > 0) {
                // Randomize on auto-advance, step on manual press
                index = ((index + dir) % count + count) % count;
                prefs.edit().putInt(KEY_INDEX, index).apply();
            }
        } catch (Exception ignored) {}
        refreshAll(ctx);
    }

    private void toggleStar(SharedPreferences prefs, String word, String translation) {
        try {
            JSONArray starred = new JSONArray(prefs.getString(KEY_STARRED_JSON, "[]"));
            int found = -1;
            for (int i = 0; i < starred.length(); i++) {
                if (word.equals(starred.getJSONObject(i).optString("word"))) { found = i; break; }
            }
            if (found >= 0) {
                JSONArray updated = new JSONArray();
                for (int i = 0; i < starred.length(); i++) if (i != found) updated.put(starred.get(i));
                prefs.edit().putString(KEY_STARRED_JSON, updated.toString()).apply();
            } else {
                JSONObject item = new JSONObject();
                item.put("word", word);
                item.put("translation", translation);
                starred.put(item);
                prefs.edit().putString(KEY_STARRED_JSON, starred.toString()).apply();
            }
        } catch (Exception ignored) {}
    }

    private void refreshAll(Context ctx) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, VocabWidgetProvider.class));
        for (int id : ids) updateWidget(ctx, mgr, id);
    }

    // ── AlarmManager ───────────────────────────────────────────────────────────

    static void scheduleAutoRotate(Context ctx) {
        SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        if (!prefs.getBoolean(KEY_AUTO_ROTATE, true)) return;
        AlarmManager alarm = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (alarm == null) return;
        alarm.setInexactRepeating(
            AlarmManager.RTC,
            System.currentTimeMillis() + AlarmManager.INTERVAL_FIVE_MINUTES,
            AlarmManager.INTERVAL_FIVE_MINUTES,
            autoNextPendingIntent(ctx)
        );
    }

    static void cancelAutoRotate(Context ctx) {
        AlarmManager alarm = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (alarm != null) alarm.cancel(autoNextPendingIntent(ctx));
    }

    private static PendingIntent autoNextPendingIntent(Context ctx) {
        Intent intent = new Intent(ctx, VocabWidgetProvider.class);
        intent.setAction(ACTION_AUTO_NEXT);
        return PendingIntent.getBroadcast(ctx, 10, intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    // ── RemoteViews builder ────────────────────────────────────────────────────

    static void updateWidget(Context ctx, AppWidgetManager mgr, int widgetId) {
        SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String wordsJson   = prefs.getString(KEY_WORDS_JSON, "[]");
        int    index       = prefs.getInt(KEY_INDEX, 0);
        boolean autoRotate = prefs.getBoolean(KEY_AUTO_ROTATE, true);

        String  word        = "Open the app";
        String  translation = "to load your daily vocabulary";
        String  counter     = "";
        boolean isStarred   = false;

        try {
            JSONArray words = new JSONArray(wordsJson);
            int count = words.length();
            if (count > 0) {
                if (index >= count) index = 0;
                JSONObject item = words.getJSONObject(index);
                word        = item.getString("word");
                translation = item.optString("translation", "");
                counter     = (index + 1) + " / " + count;

                JSONArray starred = new JSONArray(prefs.getString(KEY_STARRED_JSON, "[]"));
                for (int i = 0; i < starred.length(); i++) {
                    if (word.equals(starred.getJSONObject(i).optString("word"))) { isStarred = true; break; }
                }
            }
        } catch (Exception ignored) {}

        RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.widget_vocab);
        v.setTextViewText(R.id.widget_word,        word);
        v.setTextViewText(R.id.widget_translation, translation);
        v.setTextViewText(R.id.widget_counter,     counter);

        // Star button — filled yellow vs outline grey
        v.setTextViewText(R.id.widget_btn_star, isStarred ? "★" : "☆");
        v.setTextColor(R.id.widget_btn_star, isStarred ? 0xFFFBBF24 : 0xFF64748B);

        // Auto-rotate button — pause vs play
        v.setTextViewText(R.id.widget_btn_auto, autoRotate ? "⏸" : "▶");

        // Click: prev / next / star / auto / open
        v.setOnClickPendingIntent(R.id.widget_btn_prev, broadcast(ctx, ACTION_PREV, 0));
        v.setOnClickPendingIntent(R.id.widget_btn_next, broadcast(ctx, ACTION_NEXT, 1));
        v.setOnClickPendingIntent(R.id.widget_btn_star, broadcast(ctx, ACTION_TOGGLE_STAR, 2));
        v.setOnClickPendingIntent(R.id.widget_btn_auto, broadcast(ctx, ACTION_TOGGLE_AUTO, 3));

        Intent openIntent = new Intent(ctx, MainActivity.class);
        openIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        v.setOnClickPendingIntent(R.id.widget_word_container,
            PendingIntent.getActivity(ctx, 4, openIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));

        mgr.updateAppWidget(widgetId, v);
    }

    private static PendingIntent broadcast(Context ctx, String action, int reqCode) {
        Intent i = new Intent(ctx, VocabWidgetProvider.class);
        i.setAction(action);
        return PendingIntent.getBroadcast(ctx, reqCode, i,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
}
