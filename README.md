# Playwright E2E Framework

TypeScript end-to-end tests built with Playwright Test, page objects, shared fixtures, and a dedicated runner.

## Requirements

- Node.js 20 or newer
- npm

## Setup

```powershell
npm ci
npx playwright install chromium
Copy-Item .env.example .env
```

The sample SauceDemo credentials are public demo credentials. Keep real project credentials in local environment variables or a CI secret store; do not commit `.env`.

## Run Tests

```powershell
npm test
npm run test:chromium
npm run test:headed
npm run test:ui
npm run test:debug
npm run typecheck
npm run report
```

The standalone runner also accepts Playwright CLI arguments:

```powershell
node runner.cjs tests/testdemo.spec.ts --grep "standard user"
```

## Configuration

Set `BASE_URL`, `SAUCE_USERNAME`, and `SAUCE_PASSWORD` in `.env` for local runs. CI reads the same values from environment variables. The Playwright config enables retries on CI and records traces, screenshots, and video for failed tests.

## Structure

```text
runner.cjs                  Dedicated Playwright CLI runner
playwright.config.ts        Shared timeouts, browser, reporters, and CI policy
tests/fixtures/test.ts      Shared typed Playwright fixtures
tests/pages/                Page objects and page-level interactions
tests/*.spec.ts             Test scenarios and assertions
.github/workflows/          Continuous integration workflow
```
