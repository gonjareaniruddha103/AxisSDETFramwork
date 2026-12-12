package com.asl.mobile.pages;
import io.appium.java_client.AppiumBy;
import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.*;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;

public class HomePage {
    private final AndroidDriver driver;
    private final WebDriverWait wait;
    public HomePage(AndroidDriver driver) { this.driver = driver; wait = new WebDriverWait(driver, Duration.ofSeconds(15)); }
    public WebElement landingMarker() {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(AppiumBy.accessibilityId("home_screen")));
    }
    public void tap(By locator) { wait.until(ExpectedConditions.elementToBeClickable(locator)).click(); }
    public void enterText(By locator, String value) {
        WebElement field = wait.until(ExpectedConditions.visibilityOfElementLocated(locator));
        field.clear(); field.sendKeys(value);
    }
}
