## Hudl E2E Tests (Cypress)

Simple Cypress end‑to‑end tests for Hudl authentication flows using JavaScript and the Page Object Model (POM).

### What’s covered
- Login (success and error states)
- Invalid/malformed email handling
- Forgot password flow
- Signup (Create Account) flow and validations
- Legal footer links (Privacy Policy, Terms of Service)

### Tech used
- Node 20.x, Cypress 13+, JavaScript
- Page Object Model (POM)
- ESLint + Prettier

### Setup
1) Install dependencies
```bash
npm ci
```

2) Add credentials (local only, git‑ignored)
Create `cypress.env.json` in the project root:
```json
{
  "email": "your-hudl-email@example.com",
  "password": "your-hudl-password"
}
```
This file is in `.gitignore`. Everyone should create their own copy locally. Alternatively, you can export env vars:
```bash
export CYPRESS_email="your-hudl-email@example.com"
export CYPRESS_password="your-hudl-password"
```

### Run tests
- Open runner (headed)
```bash
npm run cypress:open
```

- Headless (default Chrome)
```bash
npm test
```

- Run a specific spec
```bash
npm test -- --spec "cypress/e2e/login/login.scenarios.cy.js"
```

### Project layout
```
cypress/
├─ e2e/login/        # Specs
├─ pageObjects/      # POM classes
└─ support/          # Commands and setup
```

### Notes
- Credentials are never committed; use `cypress.env.json` or env vars
- Semantic, resilient selectors; no hard waits
- Sessions use `cy.session()` where applicable
