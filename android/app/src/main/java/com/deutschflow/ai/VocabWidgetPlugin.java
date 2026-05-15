package com.deutschflow.ai;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.SharedPreferences;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Capacitor bridge between the web layer and the home-screen widget.
 *
 * JS usage:
 *   import { VocabWidget } from '../plugins/VocabWidget';
 *   await VocabWidget.setWords({ wordsJson: JSON.stringify([{word, translation}]) });
 *   const { starredJson } = await VocabWidget.getStarredWords();
 */
@CapacitorPlugin(name = "VocabWidget")
public class VocabWidgetPlugin extends Plugin {

    /** Push today's vocabulary into SharedPreferences and refresh all widget instances. */
    @PluginMethod
    public void setWords(PluginCall call) {
        String wordsJson = call.getString("wordsJson", "[]");
        Context ctx = getContext();

        SharedPreferences prefs = ctx.getSharedPreferences(
            VocabWidgetProvider.PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit()
            .putString(VocabWidgetProvider.KEY_WORDS_JSON, wordsJson)
            .putInt(VocabWidgetProvider.KEY_INDEX, 0)
            .apply();

        // Kick auto-rotate alarm if it isn't running yet
        VocabWidgetProvider.scheduleAutoRotate(ctx);

        // Refresh every active widget instance
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, VocabWidgetProvider.class));
        for (int id : ids) VocabWidgetProvider.updateWidget(ctx, mgr, id);

        call.resolve();
    }

    /**
     * Return words starred directly from the widget so the web layer can sync
     * them to Appwrite (e.g. on app launch).
     * Returns: { starredJson: "[{word, translation}, ...]" }
     */
    @PluginMethod
    public void getStarredWords(PluginCall call) {
        Context ctx = getContext();
        SharedPreferences prefs = ctx.getSharedPreferences(
            VocabWidgetProvider.PREFS_NAME, Context.MODE_PRIVATE);
        String starredJson = prefs.getString(VocabWidgetProvider.KEY_STARRED_JSON, "[]");

        JSObject result = new JSObject();
        result.put("starredJson", starredJson);
        call.resolve(result);
    }
}
