# SpotGamot QA Automation Suite
![Playwright E2E Tests](https://github.com/Anafathma/spotgamot-qa-suite/actions/workflows/playwright.yml/badge.svg)

Automated end-to-end (E2E) test suite for the **SpotGamot** web application, built with **Playwright** and the **Page Object Model (POM)** pattern to validate authentication, access control, medicine search, and store availability workflows.

## Tech Stack
- **Test Framework:** Playwright (Chromium)
- **Language:** JavaScript (Node.js)
- **Architecture:** Page Object Model (POM)
- **CI/CD:** GitHub Actions (automated test runs & HTML report artifacts)
- **Target App:** SpotGamot (HTML/CSS/JS, Supabase Auth, Vercel)

## Test Coverage (12 E2E Tests)

### Authentication (`tests/auth.spec.js`)
- Renders login form elements cleanly
- Shows validation error on empty field submission
- Toggles password visibility via checkbox and eye icon
- Preserves `?next=` redirect parameter on the Sign Up link
- Displays error message and re-enables submit button on invalid credentials

### Auth Guards (`tests/search.spec.js`)
- Redirects unauthenticated users from `/pages/free/browse.html` to `/pages/auth/signup.html` with account-type selection dialog
- Redirects unauthenticated users from `/pages/premium/reserve.html` to `/pages/auth/login.html?next=...`

### Medicine Search & Details (`tests/search.spec.js`)
- Loads medicine catalog and displays live item count
- Shows empty state when searching for nonexistent medicines
- Filters medicines by category chip
- Toggles the "In stock only" filter cleanly
- Navigates to individual medicine detail pages and switches store sort order (`Nearest first` ↔ `Lowest price`)

## Project Structure
```text
spotgamot-qa-suite/
├── .github/
│   └── workflows/
│       └── playwright.yml   # CI/CD pipeline
├── pages/
│   ├── AuthPage.js          # Login page object
│   └── BrowsePage.js        # Medicine search & filter page object
├── tests/
│   ├── auth.spec.js         # Authentication tests
│   └── search.spec.js       # Auth guard & search/detail tests
├── .gitignore
├── playwright.config.js
├── package.json
└── README.md