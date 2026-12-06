# DOMIQ – Smart Home Authentication & User Dashboard

A responsive front-end implementation of the DOMIQ Smart Home platform, including the full authentication flow, collapsible sidebar dashboard, live sensor telemetry charts, alert review dialogs, access control, smart lock management, and user profile diagnostics.

## 🚀 Features

- **Authentication Flow:** Sign in, Sign up, Email verification, Forgot password, and Reset password with dynamic user session persistence.
- **Smart Home Dashboard:** Collapsible left sidebar (`Home`, `Shop`, `Settings`, `Log out`), top-bar section navigation (`Dashboard`, `Sensors`, `Sensor Details`, `Alerts`, `Access Control`, `Smart Lock`), and real-time interactive SVG charts.
- **Centered Pop-up Dialogs:** Native `<dialog>` pop-ups for alert/warning diagnostics (with Day, Date, Time, and details) and general notifications.
- **User Profile & Telemetry:** Editable profile details, photo upload, per-sensor energy consumption breakdown, and filterable sensor warning history.
- **Light & Dark Mode:** Instant theme toggle with zero-flash initialization and persistence in `localStorage`.
- **Netlify Ready:** Pre-configured with `_redirects` and `netlify.toml`.

---

## 📁 Project Structure

```text
Wheeler_Project/
│
├── index.html                           # Default entry point (Sign in)
│
├── pages/
│   ├── auth/
│   │   ├── login.html                   # 01 – Sign in
│   │   ├── signup.html                  # 02 – Create account
│   │   ├── forgot-password.html         # 03 – Forgot password
│   │   ├── reset-password.html          # 04 – Reset password
│   │   └── email-verification.html      # 05 – Email verification
│   └── dashboard.html                   # 06–10 – Dashboard, Sensors, Alerts, Access, Lock & Profile
│
├── assets/
│   ├── css/
│   │   ├── styles.css                   # Core Design System, Auth & Centered Pop-ups
│   │   └── dashboard.css                # Dashboard, Sidebar, Charts & Profile Styles
│   └── js/
│       ├── utils.js                     # Theme Manager, Auth Helpers, Pop-ups & Validation
│       ├── data.js                      # Static Sensors, Alerts & Household Dataset
│       └── dashboard.js                 # Dashboard Logic, SVG Charts & Profile Editor
│
├── docs/
│   └── extracted_spec.md                # Figma Design System Specification
│
├── _redirects                           # Netlify Clean URLs & Routing Rules
├── netlify.toml                         # Netlify Deployment & Cache Headers
└── README.md                            # Project Documentation
```

---

## 🌐 How to Deploy to Netlify

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and sign in (or connect your Git repository).
2. Drag and drop the `Wheeler_Project` folder (or deploy with publish directory `.` and no build command).
