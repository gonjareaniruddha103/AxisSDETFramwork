package com.asl.mobile.tests;
import com.asl.mobile.pages.HomePage;
import io.appium.java_client.AppiumBy;
import org.openqa.selenium.*;
import org.openqa.selenium.interactions.*;
import org.testng.Assert;
import org.testng.annotations.Test;
import java.time.Duration;
import java.util.List;


public class MobileSmokeTests extends BaseMobileTest {
    @Test public void appLaunchesAndShowsLandingScreen() {
        Assert.assertTrue(new HomePage(driver).landingMarker().isDisplayed(), "Landing screen should be visible");
    }
    @Test public void validPrimaryWorkflow() {
        HomePage p = new HomePage(driver); p.landingMarker();
        p.tap(AppiumBy.accessibilityId("primary_action"));
        p.enterText(AppiumBy.accessibilityId("username_input"), "test.user");
        p.enterText(AppiumBy.accessibilityId("password_input"), "ValidPass123");
        p.tap(AppiumBy.accessibilityId("submit_button"));
        Assert.assertTrue(driver.findElement(AppiumBy.accessibilityId("success_message")).isDisplayed());
    }
    @Test public void blankInputShowsValidationMessage() {
        HomePage p = new HomePage(driver); p.landingMarker();
        p.tap(AppiumBy.accessibilityId("primary_action"));
        p.tap(AppiumBy.accessibilityId("submit_button"));
        Assert.assertTrue(driver.findElement(AppiumBy.accessibilityId("validation_error")).isDisplayed());
    }
    @Test public void navigationOpensSettingsScreen() {
        HomePage p = new HomePage(driver); p.landingMarker();
        p.tap(AppiumBy.accessibilityId("settings_menu"));
        Assert.assertTrue(driver.findElement(AppiumBy.accessibilityId("settings_screen_title")).isDisplayed());
    }
    // Reusable vertical-scroll gesture; adapt coordinates to the target screen.
    protected void verticalScroll() {
        Dimension d = driver.manage().window().getSize();
        int x=d.width/2, from=(int)(d.height*.8), to=(int)(d.height*.25);
        PointerInput finger = new PointerInput(PointerInput.Kind.TOUCH, "finger");
        Sequence swipe = new Sequence(finger, 1);
        swipe.addAction(finger.createPointerMove(Duration.ZERO, PointerInput.Origin.viewport(), x, from));
        swipe.addAction(finger.createPointerDown(PointerInput.MouseButton.LEFT.asArg()));
        swipe.addAction(finger.createPointerMove(Duration.ofMillis(600), PointerInput.Origin.viewport(), x, to));
        swipe.addAction(finger.createPointerUp(PointerInput.MouseButton.LEFT.asArg()));
        driver.perform(List.of(swipe));
    }
}
