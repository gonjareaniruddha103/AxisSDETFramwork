# Framework architecture and design decisions

- **Playwright Test** is the runner and provides fixtures, assertions, retries, parallel workers, traces, screenshots and HTML reporting.
- **Page Object Model** keeps selectors/actions in `src/pages` and test intent in `tests`.
- **Fixtures** provide page objects to tests and inherit Playwright's isolated browser context per test.
- **Configuration** is read from `.env` and `playwright.config.js`; CI environment variables override local defaults.
- **API tests** use Playwright's built-in `APIRequestContext` fixture; request/response assertions remain in API test files.
- **Reporting** includes HTML and Allure. Traces, screenshots and videos are retained on failure.
- **Email** is an optional post-run helper using Nodemailer and SMTP environment secrets. Invoke `node scripts/send-report.js` from CI after tests.
- **CI/CD** uses GitHub Actions, installs browser dependencies, runs tests and uploads report artifacts.

## Scaling to 500–1,000 tests
Group suites by feature, use tags/grep for smoke vs regression, shard tests in CI, track test duration, isolate data per worker, avoid shared accounts/state, and investigate flaky failures before adding retries. Keep tests deterministic and use stable test IDs/accessible locators.

## API approach
Playwright APIRequestContext keeps API tests in the same JavaScript/Playwright stack. JSONPlaceholder simulates write operations; validate response status, headers and body, and do not assume write operations persist.

## Mobile limitation
Native mobile apps require Appium (or another native automation tool); Playwright is not a native Android/iOS replacement. This project documents the required separate Appium module rather than claiming native mobile coverage has run.

## Security
Do not commit `.env`, passwords, SMTP credentials, access tokens or customer data. Use CI secrets.
