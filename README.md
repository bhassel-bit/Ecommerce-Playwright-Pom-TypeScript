# Ecommerce Playwright POM — TypeScript

Author: Brook Hassel — Day 32.

## Structure
Seven typed page classes, six test specs, JSON data-driven login, strict TypeScript and four browser projects.

## Setup
Run npm ci, npx playwright install chromium firefox webkit msedge, then npm run typecheck.
Set TEST_EMAIL and TEST_PASSWORD privately in the shell for the authenticated tests.

## Execution
npm test; npm run regression; npm run sanity; npm run datadriven; npx playwright show-report.

## Validation
Strict TypeScript compilation passed. 40 executions discovered; eight launch and add-to-cart tests passed in 7 seconds on Windows across Chromium, Firefox, Edge and WebKit. The remaining 32 require training account credentials. No reports or secrets should be committed.
