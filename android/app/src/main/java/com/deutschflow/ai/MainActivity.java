package com.deutschflow.ai;

import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    private static final int STATUS_BAR_COLOR = Color.parseColor("#4338CA");
    private static final int NAVIGATION_BAR_COLOR = Color.parseColor("#020617");

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(VocabWidgetPlugin.class);
        super.onCreate(savedInstanceState);
        applySystemBarTheme();
    }

    @Override
    public void onResume() {
        super.onResume();
        applySystemBarTheme();
    }

    private void applySystemBarTheme() {
        Window window = getWindow();
        window.setStatusBarColor(STATUS_BAR_COLOR);
        window.setNavigationBarColor(NAVIGATION_BAR_COLOR);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            int flags = window.getDecorView().getSystemUiVisibility();
            flags &= ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                flags &= ~View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            }

            window.getDecorView().setSystemUiVisibility(flags);
        }
    }
}
