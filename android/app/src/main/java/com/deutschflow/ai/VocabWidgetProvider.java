package com.deutschflow.ai;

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

    public static final String PREFS_NAME = "DeutschFlowWidget";
    public static final String KEY_WORDS_JSON = "wordsJson";
    public static final String KEY_INDEX = "wordIndex";

    static final String ACTION_NEXT = "com.deutschflow.ai.WIDGET_NEXT";
    static final String ACTION_PREV = "com.deutschflow.ai.WIDGET_PREV";

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] appWidgetIds) {
        for (int id : appWidgetIds) {
            updateWidget(context, manager, id);
        }
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);

        String action = intent.getAction();
        if (!ACTION_NEXT.equals(action) && !ACTION_PREV.equals(action)) return;

        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String wordsJson = prefs.getString(KEY_WORDS_JSON, "[]");
        int index = prefs.getInt(KEY_INDEX, 0);

        try {
            JSONArray words = new JSONArray(wordsJson);
            int count = words.length();
            if (count == 0) return;

            if (ACTION_NEXT.equals(action)) {
                index = (index + 1) % count;
            } else {
                index = (index - 1 + count) % count;
            }

            prefs.edit().putInt(KEY_INDEX, index).apply();
        } catch (Exception ignored) {}

        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, VocabWidgetProvider.class));
        for (int id : ids) {
            updateWidget(context, manager, id);
        }
    }

    static void updateWidget(Context context, AppWidgetManager manager, int widgetId) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String wordsJson = prefs.getString(KEY_WORDS_JSON, "[]");
        int index = prefs.getInt(KEY_INDEX, 0);

        String word = "Open the app";
        String translation = "to load your daily vocabulary";
        String counter = "";

        try {
            JSONArray words = new JSONArray(wordsJson);
            int count = words.length();
            if (count > 0) {
                if (index >= count) index = 0;
                JSONObject item = words.getJSONObject(index);
                word = item.getString("word");
                translation = item.optString("translation", "");
                counter = (index + 1) + " / " + count;
            }
        } catch (Exception ignored) {}

        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_vocab);
        views.setTextViewText(R.id.widget_word, word);
        views.setTextViewText(R.id.widget_translation, translation);
        views.setTextViewText(R.id.widget_counter, counter);

        // Next
        Intent nextIntent = new Intent(context, VocabWidgetProvider.class);
        nextIntent.setAction(ACTION_NEXT);
        PendingIntent nextPending = PendingIntent.getBroadcast(
            context, 0, nextIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        views.setOnClickPendingIntent(R.id.widget_btn_next, nextPending);

        // Prev
        Intent prevIntent = new Intent(context, VocabWidgetProvider.class);
        prevIntent.setAction(ACTION_PREV);
        PendingIntent prevPending = PendingIntent.getBroadcast(
            context, 1, prevIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        views.setOnClickPendingIntent(R.id.widget_btn_prev, prevPending);

        // Tap word area → open app
        Intent openIntent = new Intent(context, MainActivity.class);
        openIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent openPending = PendingIntent.getActivity(
            context, 2, openIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        views.setOnClickPendingIntent(R.id.widget_word_container, openPending);

        manager.updateAppWidget(widgetId, views);
    }
}
