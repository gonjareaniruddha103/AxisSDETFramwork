package com.asl.mobile.config;
import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.android.options.UiAutomator2Options;
import java.net.URL;
import java.time.Duration;

public final class DriverFactory {
    private DriverFactory() {}
    public static AndroidDriver createAndroidDriver() throws Exception {
        String server = value("APPIUM_URL", "http://127.0.0.1:4723");
        UiAutomator2Options options = new UiAutomator2Options()
            .setDeviceName(value("ANDROID_DEVICE_NAME", "Android Emulator"))
            .setAutomationName("UiAutomator2")
            .setNewCommandTimeout(Duration.ofSeconds(120))
            .setAutoGrantPermissions(true);
        String version = value("ANDROID_PLATFORM_VERSION", "");
        if (!version.isBlank()) options.setPlatformVersion(version);
        String apk = value("ANDROID_APP_PATH", "");
        if (!apk.isBlank()) options.setApp(apk);
        else {
            options.setAppPackage(value("ANDROID_APP_PACKAGE", "com.example.app"));
            options.setAppActivity(value("ANDROID_APP_ACTIVITY", ".MainActivity"));
        }
        return new AndroidDriver(new URL(server), options);
    }
    private static String value(String key, String fallback) {
        String v = System.getenv(key); return v == null || v.isBlank() ? fallback : v;
    }
}
