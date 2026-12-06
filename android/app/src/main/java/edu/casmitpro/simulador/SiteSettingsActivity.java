package edu.casmitpro.simulador;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;

import com.google.androidbrowserhelper.trusted.ManageDataLauncherActivity;

/**
 * CASMITPro: "Configurar en CASMITPro" (Información de la app) abre los
 * permisos del sitio en Chrome, igual que hacía el atajo "Site Settings".
 */
public class SiteSettingsActivity extends Activity {
    private static final String ACTION_SITE_SETTINGS =
            "android.support.customtabs.action.SITE_SETTINGS_SHORTCUT";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        Intent intent = new Intent(this, ManageDataLauncherActivity.class);
        intent.setAction(ACTION_SITE_SETTINGS);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            startActivity(intent);
        } catch (Exception ignored) {
        }
        finish();
    }
}
