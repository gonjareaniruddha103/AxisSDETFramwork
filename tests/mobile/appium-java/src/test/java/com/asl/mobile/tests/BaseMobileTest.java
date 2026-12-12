package com.asl.mobile.tests;
import com.asl.mobile.config.DriverFactory;
import io.appium.java_client.android.AndroidDriver;
import org.testng.ITestResult;
import org.testng.annotations.*;
import java.nio.file.*;
import java.util.UUID;

public class BaseMobileTest {
    protected AndroidDriver driver;
    @BeforeMethod public void setUp() throws Exception { driver = DriverFactory.createAndroidDriver(); }
    @AfterMethod(alwaysRun = true) public void tearDown(ITestResult result) {
        if (driver == null) return;
        if (!result.isSuccess()) try {
            Path dir = Path.of("target", "screenshots"); Files.createDirectories(dir);
            Path target = dir.resolve(result.getMethod().getMethodName() + "-" + UUID.randomUUID() + ".png");
            Files.copy(driver.getScreenshotAs(org.openqa.selenium.OutputType.FILE).toPath(), target);
        } catch (Exception e) { System.err.println("Screenshot capture failed: " + e.getMessage()); }
        try { driver.quit(); } catch (Exception ignored) { }
    }
}
