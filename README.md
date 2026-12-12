# ASL SDET – JavaScript + Playwright Automation Framework

A ready-to-open VS Code project based on the uploaded 11-page ASL SDET assessment, implemented in JavaScript with Playwright Test.

## Included
- SauceDemo web automation: login positive/negative, product listing/count, sort by price/name, cart add/remove, end-to-end checkout, required-field negative tests.
- JSONPlaceholder API automation: GET all/single, POST, PUT, PATCH, DELETE, missing resource and incomplete payload behavior.
- Page Object Model and reusable fixtures.
- Environment configuration with `.env`.
- Chromium by default; Playwright projects can be extended for Firefox/WebKit.
- HTML + Allure reporting; screenshots, video and trace on failure.
- Optional SMTP email notification helper.
- GitHub Actions CI workflow.
- 14 manual test cases, exploratory testing notes, sample defect and architecture/design documentation.
- Native mobile automation guidance.

## Prerequisites
- Node.js 20 LTS recommended
- npm
- VS Code
- Internet for npm dependencies and browser download

## Open in VS Code
1. Download and extract this ZIP.
2. VS Code > File > Open Folder > `ASL_SDET_Playwright_JavaScript`.
3. Open terminal in VS Code.

## Install and execute
```bash
npm install
npx playwright install chromium
npx playwright test
```

Run only web or API:
```bash
npm run test:web
npm run test:api
```

Run headed / debug:
```bash
npm run test:headed
npm run test:debug
```

View HTML report:
```bash
npm run report
```

Generate/open Allure report:
```bash
npm run allure:generate
npm run allure:open
```
Allure CLI may require a compatible Java runtime.

## Configuration
Copy `.env.example` to `.env` and update values:
- `BASE_URL`
- `API_BASE_URL`
- `BROWSER`
- `HEADLESS`
- optional SMTP variables

Never commit `.env` or credentials.

## Project structure
```text
src/
  config/       environment configuration
  fixtures/     reusable Playwright fixtures
  pages/        Page Object Model classes
  utils/        optional email reporting
tests/
  web/          SauceDemo UI tests
  api/          JSONPlaceholder API tests
  mobile/       Appium Java native Android module
docs/           manual test cases and design decisions
scripts/        optional email report script
.github/        GitHub Actions pipeline
```

## Mobile automation
The assessment requests Appium Java. The project keeps Playwright JavaScript for web/API and includes a separate Maven module at `tests/mobile/appium-java/` using the Appium Java Client. See `tests/mobile/README.md` and the module README for setup and execution. Mobile locators are starter placeholders and must be mapped to the selected AUT.

## Assessment mapping and limitations
- Web and API source code is included.
- Appium Java starter code and representative native mobile tests are included; no native device test has been executed.
- JSONPlaceholder is a fake REST API; POST/PUT/PATCH/DELETE operations are simulated and are not expected to persist.
- SMTP email is optional and only works after valid secrets are configured.
- Review live application selectors and execute the suite locally before submission.
