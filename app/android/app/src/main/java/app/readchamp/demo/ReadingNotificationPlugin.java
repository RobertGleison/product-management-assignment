package app.readchamp.demo;

import android.Manifest;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

/**
 * Ongoing "Reading" notification with a live chronometer while the reading timer runs:
 * the Android stand-in for the iOS Live Activity. Tapping it opens readchamp://timer.
 */
@CapacitorPlugin(
    name = "ReadingNotification",
    permissions = { @Permission(alias = "notifications", strings = { Manifest.permission.POST_NOTIFICATIONS }) }
)
public class ReadingNotificationPlugin extends Plugin {

    private static final String CHANNEL_ID = "reading_timer";
    private static final int NOTIFICATION_ID = 1201;

    @PluginMethod
    public void start(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 33 && getPermissionState("notifications") != PermissionState.GRANTED) {
            requestPermissionForAlias("notifications", call, "afterPermission");
            return;
        }
        show(call, true);
    }

    @PermissionCallback
    private void afterPermission(PluginCall call) {
        if (getPermissionState("notifications") == PermissionState.GRANTED) show(call, true);
        else call.resolve();
    }

    @PluginMethod
    public void pause(PluginCall call) {
        show(call, false);
    }

    @PluginMethod
    public void stop(PluginCall call) {
        NotificationManagerCompat.from(getContext()).cancel(NOTIFICATION_ID);
        call.resolve();
    }

    private void show(PluginCall call, boolean running) {
        Context ctx = getContext();
        ensureChannel(ctx);

        Intent open = new Intent(Intent.ACTION_VIEW, Uri.parse("readchamp://timer"));
        open.setPackage(ctx.getPackageName());
        PendingIntent tap = PendingIntent.getActivity(ctx, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);

        String title = call.getString("title", "Reading");
        String text = call.getString("text", "");
        NotificationCompat.Builder b = new NotificationCompat.Builder(ctx, CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_stat_reading)
            .setColor(0xFFC24A1A)
            .setContentTitle(title)
            .setContentText(text)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(text))
            .setContentIntent(tap)
            .setOngoing(true)
            .setOnlyAlertOnce(true)
            .setSilent(true)
            .setCategory(NotificationCompat.CATEGORY_STOPWATCH)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC);
        // Android 16+ may promote it to a Live Update (status-bar chip / lock screen). Ignored elsewhere.
        Bundle extras = new Bundle();
        extras.putBoolean("android.requestPromotedOngoing", true);
        b.addExtras(extras);
        if (running) {
            long startedAt = call.getLong("startedAt", System.currentTimeMillis());
            b.setWhen(startedAt).setShowWhen(true).setUsesChronometer(true);
        } else {
            b.setShowWhen(false);
        }
        try {
            NotificationManagerCompat.from(ctx).notify(NOTIFICATION_ID, b.build());
        } catch (SecurityException e) {
            // Permission denied: the timer still works, just without the notification.
        }
        call.resolve();
    }

    private void ensureChannel(Context ctx) {
        NotificationManager nm = ctx.getSystemService(NotificationManager.class);
        if (nm.getNotificationChannel(CHANNEL_ID) != null) return;
        NotificationChannel ch = new NotificationChannel(CHANNEL_ID, "Reading timer", NotificationManager.IMPORTANCE_LOW);
        ch.setDescription("Shows your reading session while the timer runs");
        ch.setShowBadge(false);
        nm.createNotificationChannel(ch);
    }
}
