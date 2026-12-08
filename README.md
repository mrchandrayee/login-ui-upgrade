# Episode 1 — Login UI Upgrade

A responsive HTML/CSS/JavaScript recreation of the supplied 60-second **LOGIN UI UPGRADE** video.

## Video content recreated

### Basic Login UI
- Two-column white card.
- Purple/blue left illustration panel with “Welcome Back!” and “Your journey continues here.”
- Secure phone login illustration, person and shield/check graphic.
- Right-side sign-in form:
  - Sign in to your account
  - Email Address
  - Password with visibility control
  - Remember me
  - Forgot password?
  - Sign In
  - Sign Up
  - OR divider
  - Google and Apple buttons

### Premium Login UI
- Rounded card with purple gradient illustration panel.
- “Welcome Back!” heading and custom vector illustration of two people, security badge and devices.
- Right-side sign-in form.
- Continue with Google and Continue with Apple buttons above the OR divider.
- Email Address and Password fields, password visibility toggle, Remember me, Forgot password, Sign In and Sign Up.

## Functionality
- Native email and password validation.
- Password show/hide.
- Remember-me checkbox.
- Sign-in form submit feedback.
- Google/Apple button feedback.
- Forgot-password and Sign-Up feedback.
- Responsive mobile layout.

## Run locally
No dependencies, package installation or build step required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure
```text
login-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Source fidelity note
The video shows both UI designs clearly, including their labels, field order and social-login placement. The source-code panes are displayed too small to reliably transcribe verbatim. This project recreates the visible design and front-end interactions as a runnable implementation; it is not a byte-for-byte extraction of the original source. Authentication, OAuth, password reset and account creation require backend/provider integration and are intentionally not represented as connected.
