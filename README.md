Ito na ang clean English version ng `README.md` mo—tinanggal ko na rin yung note tungkol sa Taglish comments at in-update ko na yung demo account sa `jofrancis@asikaso.ph` para tugma na sa `auth.js` ng `asikaso-clean` repository mo:

```markdown
# ASIKASO PH

A web guide for first-time jobseekers in the Philippines, built with HTML, CSS, and JavaScript.

- **Subject:** ITE 105 - Web Application and Design (Mr. Jofrancis Gregorio)
- **Group:** BSIS 2 - 01 (Group 5) — Dr. Filemon C. Aguilar Memorial College of Las Piñas
- **Repository:** `AsikasoPH/AsikasoPH.github.io`

---

## 1. About the Project

**Asikaso PH** is an open-access web guide for fresh graduates and first-time jobseekers (based on the PSAHelpline.ph guide). No account is required to browse the informational pages—authentication is only used for **My Checklist**, where users can save their document preparation progress.

### Features
- **Requirements:** Step-by-step guide for 8 core pre-employment requirements (PSA Birth Certificate, TIN, SSS, PhilHealth, Pag-IBIG, NBI Clearance, TOR, Occupational Permit) plus 3 optional requirements.
- **Hiring:** Sample job postings with a live search filter.
- **Where to Go:** Office and location finder that opens directions directly in Google Maps.
- **Free Documents:** Eligibility checker for RA 11261 (First-Time Jobseekers Assistance Act).
- **My Checklist:** Personal document tracker with a progress bar (saved per user account).
- **Authentication:** Sign up, Login, Logout, and Show/Hide Password functionality.

### Tech Stack
- **HTML & CSS:** Page structure and responsive styling across all pages (`css/style.css`).
- **JavaScript:** Client-side logic for authentication, checklist tracking, live search, and eligibility checks.
- **localStorage:** Browser-based storage used to save registered accounts, active sessions, and checklist progress (no external database or backend server).
- **Hosting:** Deployed via Vercel connected to the GitHub repository.

---

## 2. File Structure

```text
AsikasoPH.github.io/
├── index.html          # Home page and site overview
├── requirements.html   # Step-by-step document guides
├── hiring.html         # Sample hiring notices with live search
├── offices.html        # Google Maps office locator
├── free-docs.html      # RA 11261 eligibility checker
├── checklist.html      # Personal progress tracker (requires login)
├── login.html          # User login form
├── signup.html         # User registration form
├── references.html     # List of information sources
├── css/style.css       # Shared stylesheet for the entire website
├── js/
│   ├── auth.js         # Sign up, login, logout, session check, and show password
│   ├── checklist.js    # Saves/loads checklist ticks and updates the progress bar
│   ├── hiring.js       # Live search filter on the hiring page
│   ├── offices.js      # Google Maps search URL generator
│   └── free-docs.js    # Checkbox validation for the free documents checker
└── images/logo.png     # Website logo and browser favicon

```

---

## 3. How the System Works

### localStorage Keys

* `asikaso_users` — List of registered email addresses and passwords.
* `asikaso_current_user` — Email address of the currently logged-in user (active session).
* `asikaso_checklist_<email>` — Saved checklist items tied to a specific user account.

### Feature Workflows

* **Sign Up & Login (`auth.js`):** Validates the email format, enforces a minimum password length of 6 characters, and checks that passwords match during registration. Once validated, user data is saved to `asikaso_users`, `asikaso_current_user` is set, and the user is redirected to `checklist.html`.
* **Session & Logout (`auth.js`):** Runs across all pages to toggle the Login/Logout link in the navigation bar. Logging out clears `asikaso_current_user` while retaining the user's saved checklist progress.
* **Show/Hide Password (`auth.js`):** Toggles the password input attribute between `type="password"` and `type="text"` when the checkbox is checked.
* **My Checklist (`checklist.js`):** Loads saved checklist items using the active user's email. Automatically saves every check/uncheck action and updates the progress bar based on the 8 core requirements.
* **Demo Account:** `jofrancis@asikaso.ph` / `jogwapo` (automatically initialized in `auth.js` if `localStorage` has no existing account).

```

```
