# Native Mobile Automation – Appium Java Client

Separate Maven module for native Android automation. The parent project remains JavaScript + Playwright for web and API tests. This module uses the **Appium Java Client**, matching the mobile technology requested in the assessment.

## Prerequisites
- JDK 17+, Maven 3.9+
- Node.js/npm for Appium server
- Android Studio, Android SDK/platform-tools
- Android emulator or USB-connected device (USB debugging enabled)
- Appium 2, UiAutomator2 driver, and an APK or installed app under test (AUT)

## Install and start Appium
```bash
npm install --global appium
appium driver install uiautomator2
adb devices
appium
```
Keep the server running at `http://127.0.0.1:4723`.

## Configure the app
Set environment variables before running. PowerShell example:
```powershell
$env:APPIUM_URL="http://127.0.0.1:4723"
$env:ANDROID_DEVICE_NAME="Android Emulator"
$env:ANDROID_APP_PATH="C:\apps\your-app.apk"
```
Alternatively, clear `ANDROID_APP_PATH` and set `ANDROID_APP_PACKAGE` and `ANDROID_APP_ACTIVITY` for an app already installed on the device.

## Execute
From this folder:
```bash
mvn clean test
```
Failure screenshots are written to `target/screenshots/`.

## Included scenarios
- App launch and landing-screen check.
- Valid primary workflow.
- Blank-input validation.
- Navigation to a settings screen.

The accessibility IDs in the starter tests (`home_screen`, `primary_action`, `username_input`, `password_input`, `submit_button`, `success_message`, `validation_error`, `settings_menu`, `settings_screen_title`) are **placeholders**. Replace them with the actual AUT's accessibility IDs/resource IDs and test data. This starter cannot pass against an arbitrary APK without app-specific locators.

## Interactions, waits and diagnostics
Tap and text entry are shown in the Page Object and tests; a vertical swipe helper is included. Add horizontal swipe and long press with W3C Actions (`PointerInput`/`Sequence`) using coordinates or elements from the AUT. Use explicit waits for screen transitions and dynamic elements; avoid relying on fixed sleeps. For popups, wait for the dialog and assert its text before interacting. `setAutoGrantPermissions(true)` handles supported runtime permissions; handle other system prompts explicitly. For background/foreground, use `driver.runAppInBackground(Duration.ofSeconds(n))` then `driver.activateApp(appPackage)`. On device loss, inspect `adb devices` and Appium logs, reconnect/restart the device, and create a fresh session. Failure screenshots are captured when possible.

## Android and iOS
This starter is Android-only and uses UiAutomator2. Android locator options include accessibility IDs, resource IDs and UiAutomator selectors; use XPath only when necessary. iOS requires an iOS simulator/device and XCUITest driver, plus iOS-specific capabilities and locators such as accessibility identifiers, predicates or class chains. Add a separate iOS driver configuration rather than reusing Android capabilities.

## Execution status
This module has not been executed against a real AUT/device in this environment. Configure a real Android device/emulator and app, replace placeholder locators, then run the suite. Do not report tests as executed before that validation.
