# ASIKASO PH

Website guide para sa mga first-time jobseeker sa Pilipinas. Gawa sa HTML, CSS, at JavaScript.

- **Subject:** ITE 105 - Web Application and Design (Mr. Jofrancis Gregorio)
- **Group:** BSIS 2 - 01 (Group 5) — Dr. Filemon C. Aguilar Memorial College of Las Piñas
- **Repository:** `AsikasoPH/AsikasoPH.github.io`

---

## 1. Tungkol sa Project

Isang open-access web guide ang **Asikaso PH** para sa mga fresh grad at first-time jobseeker (batay sa PSAHelpline.ph guide). Hindi na kailangan ng account para magbasa—ginagamit lang ang login para sa **My Checklist** kung saan nase-save ang progress ng user.

### Features
- **Requirements:** Step-by-step guide para sa 8 main requirements (PSA, TIN, SSS, PhilHealth, Pag-IBIG, NBI, TOR, Occupational Permit) + 3 optional requirements.
- **Hiring:** Sample job postings na may live search filter.
- **Where to Go:** Office at location finder na nagbubukas diretso sa Google Maps.
- **Free Documents:** Checker kung qualified sa RA 11261 (First-Time Jobseekers Assistance Act).
- **My Checklist:** Personal tracker na may progress bar (naka-save per account).
- **Auth:** Sign up, Login, Logout, at Show/Hide Password.

### Tech Stack
- **HTML & CSS:** Structure at responsive layout ng lahat ng pages (`css/style.css`).
- **JavaScript:** Client-side logic para sa auth, checklist, search, at checkers.
- **localStorage:** Dito nase-save ang accounts at checklist progress sa browser ng user (walang external database o server).
- **Hosting:** Deployed via Vercel connected sa GitHub repository.

---

## 2. File Structure

```text
AsikasoPH.github.io/
├── index.html          # Home page at overview
├── requirements.html   # Listahan at steps ng mga dokumento
├── hiring.html         # Sample hiring notices + search
├── offices.html        # Google Maps office finder
├── free-docs.html      # RA 11261 eligibility checker
├── checklist.html      # Personal progress tracker (requires login)
├── login.html          # Login form
├── signup.html         # Registration form
├── references.html     # Pinagkunan ng impormasyon
├── css/style.css       # Stylesheet ng buong website
├── js/
│   ├── auth.js         # Sign up, login, logout, session check, show password
│   ├── checklist.js    # Save/load ng checklist ticks at progress bar
│   ├── hiring.js       # Live search filter sa hiring page
│   ├── offices.js      # Google Maps URL generator
│   └── free-docs.js    # Checkbox validation sa free docs
└── images/logo.png     # Site logo at favicon

```

*(Note: May Taglish comments sa loob ng bawat HTML, CSS, at JS file para madaling basahin habang nag-aaral.)*

---

## 3. Paano Gumagana ang System

### localStorage Keys

* `asikaso_users` — listahan ng registered emails at passwords.
* `asikaso_current_user` — email ng kasalukuyang naka-login (active session).
* `asikaso_checklist_<email>` — naka-save na checklist items para sa specific account.

### Flow ng Features

* **Sign Up & Login (`auth.js`):** Chine-check kung valid ang email, minimum 6 characters ang password, at tugma ang confirm password. Kapag valid, sine-save sa `asikaso_users`, sine-set ang `asikaso_current_user`, at nagre-redirect sa `checklist.html`.
* **Session & Logout (`auth.js`):** Tumatakbo sa lahat ng pages para i-toggle ang Login/Logout button sa navbar. Kapag nag-logout, binubura lang ang `asikaso_current_user` pero nananatili ang saved checklist.
* **Show/Hide Password (`auth.js`):** Pinapalitan lang ang `type="password"` patungong `type="text"` kapag naka-check ang box.
* **My Checklist (`checklist.js`):** Ni-lo-load ang saved ticks gamit ang email ng user. Auto-save ang bawat check/uncheck at ina-update ang progress bar base sa 8 core requirements.
* **Demo Account:** `jofrancis@gwapo.ph` / `jogwapo` (auto-created sa `auth.js` kung wala pang laman ang `localStorage`).

```

```
