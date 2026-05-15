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
 * Capacitor bridge that lets the web layer push vocabulary data into
 * SharedPreferences so the home-screen widget can read it without the
 * app being open.
 *
 * JS usage:
 *   import { VocabWidget } from '../plugins/VocabWidget';
 *   await VocabWidget.setWords({ wordsJson: JSON.stringify([{word, translation}]) });
 */
@CapacitorPlugin(name = "VocabWidget")
public class VocabWidgetPlugin extends Plugin {

    @PluginMethod
    public void setWords(PluginCall call) {
        String wordsJson = call.getString("wordsJson", "[]");

        Context context = getContext();
        SharedPreferences prefs = context.getSharedPreferences(
            VocabWidgetProvider.PREFS_NAME, Context.MODE_PRIVATE
        );
        prefs.edit()
            .putString(VocabWidgetProvider.KEY_WORDS_JSON, wordsJson)
            .putInt(VocabWidgetProvider.KEY_INDEX, 0)
            .apply();

        // Push updated data to every active widget instance
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        int[] ids = manager.getAppWidgetIds(
            new ComponentName(context, VocabWidgetProvider.class)
        );
        for (int id : ids) {
            VocabWidgetProvider.updateWidget(context, manager, id);
        }

        call.resolve();
    }
}
