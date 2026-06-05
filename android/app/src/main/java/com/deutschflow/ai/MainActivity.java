package com.deutschflow.ai;

import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowInsetsController;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    // Match the app's dark background (#0B0B0F)
    private static final int STATUS_BAR_COLOR     = Color.parseColor("#0B0B0F");
    private static final int NAVIGATION_BAR_COLOR  = Color.parseColor("#0B0B0F");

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

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            // Android 11+: use the modern WindowInsetsController API
            WindowInsetsController ctrl = window.getInsetsController();
            if (ctrl != null) {
                // Light icons = false → white icons on the dark background
                ctrl.setSystemBarsAppearance(0,
                    WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS |
                    WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS);
            }
        } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            // Android 6-10: use the legacy flags
            View decorView = window.getDecorView();
            int flags = decorView.getSystemUiVisibility();
            flags &= ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                flags &= ~View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            }
            decorView.setSystemUiVisibility(flags);
        }
    }
}
