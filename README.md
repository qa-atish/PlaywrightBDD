# parabank-bdd

Playwright + TypeScript + Cucumber (BDD) + Page Object Model example for ParaBank registration and login.

## Setup

```bash
npm install
npm run install:browsers
```

## Run tests

Headless (default):
```bash
npx cucumber-js
# or
npm run test
```

Headed/visible:
```bash
HEADLESS=false npx cucumber-js
# or
npm run test:headed
```

## Open the HTML report:
macOS: open reports/cucumber-report.html
Linux: xdg-open reports/cucumber-report.html
Windows: start reports\cucumber-report.html

The feature registers a user on ParaBank and then logs in with the same credentials.
