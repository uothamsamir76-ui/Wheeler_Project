The following is a <SYSTEM_MESSAGE> not actually sent by the user. It is provided by the system as important information to pay attention to.

<SYSTEM_MESSAGE>
[Message] timestamp=2026-11-23T20:14:03Z sender=46e26757-b9ef-49fc-a9c4-d6095ea3f5b5 priority=MESSAGE_PRIORITY_HIGH content=COMPLETED / TASK_COMPLETED

Successfully inspected and documented all 5 DOMIQ authentication screens from Figma (visited origin: https://www.figma.com).

High-resolution screenshots captured:
- Screen 01 – Login: C:\Users\Lenovo\.gemini\antigravity\brain\46e26757-b9ef-49fc-a9c4-d6095ea3f5b5\browser_sandbox\screenshots\step_45_shot_1_screen_01_login.png
- Screen 02 – Sign Up: C:\Users\Lenovo\.gemini\antigravity\brain\46e26757-b9ef-49fc-a9c4-d6095ea3f5b5\browser_sandbox\screenshots\step_55_shot_1_screen_02_signup.png
- Screen 03 – Forgot Password: C:\Users\Lenovo\.gemini\antigravity\brain\46e26757-b9ef-49fc-a9c4-d6095ea3f5b5\browser_sandbox\screenshots\step_57_shot_1_screen_03_forgot_password.png
- Screen 04 – Reset Password: C:\Users\Lenovo\.gemini\antigravity\brain\46e26757-b9ef-49fc-a9c4-d6095ea3f5b5\browser_sandbox\screenshots\step_59_shot_1_screen_04_reset_password.png
- Screen 05 – Email Verification: C:\Users\Lenovo\.gemini\antigravity\brain\46e26757-b9ef-49fc-a9c4-d6095ea3f5b5\browser_sandbox\screenshots\step_61_shot_1_screen_05_email_verification.png

---

# Comprehensive Design Specification: DOMIQ Authentication Flow

## Global Design System & Layout Architecture

### 1. Overall Layout & Frame Dimensions
- **Frame Size:** `1440px` width × `900px` height (Desktop standard viewport).
- **Structure:** Split-screen layout divided into two equal columns:
  - **Left Column (50% / 720px width):** Light Mode Form Panel (`background: #FFFFFF`).
  - **Right Column (50% / 720px width):** Branded Hero / Visual Showcase Panel (`background: #0B192C` deep midnight navy).
- **Responsive Hints:** On smaller viewports (< 1024px / tablet & mobile), collapse into a single-column layout showing the form panel with the brand logo centered at top; hide the right illustration panel or convert it to a subtle top banner.

---

### 2. Common Right Panel (Hero & Security Showcase)
*Identical across all 5 screens for brand consistency:*
- **Background Color:** `#0B192C` (Deep navy / dark slate).
- **Top Eyebrow Badge:**
  - Text: `SMARTER MONITORING. SAFER LIVING.`
  - Typography: ~11px, Uppercase, Font-weight: 700, Letter-spacing: `1.5px`.
  - Color: `#38BDF8` (Vibrant electric sky blue / cyan).
- **Display Heading:**
  - Text: `Your home,\nconnected and\nprotected.`
  - Typography: ~42px, Font-weight: 700 (Bold), Line-height: `1.15`, Tracking: `-0.02em`.
  - Color: `#FFFFFF`.
- **Subheading:**
  - Text: `One simple platform for your sensors, access, and home security.`
  - Typography: ~15px, Font-weight: 400 (Regular), Line-height: `1.5`.
  - Color: `#94A3B8` (Muted slate blue).
- **Abstract Illustration:**
  - Overlapping translucent circles evoking smart home sensor zones:
    - Left circle: `#0D9488` (Teal / cyan tint, opacity ~40%).
    - Right circle: `#1E3A8A` (Deep royal blue tint, opacity ~60%).
    - Center element: Thin circular ring (`1.5px solid #22D3EE`) encircling a stylized minimalist 2D house outline.
    - House icon: Slate-blue gable roof, dark body, glowing turquoise (`#00F5D4` / `#22D3EE`) door accent and window highlights.
- **Floating Status Card ("HOME SECURITY STATUS"):**
  - Container: Glassmorphism / dark card, `background: rgba(15, 23, 42, 0.75)`, `border: 1px solid rgba(255, 255, 255, 0.1)`, `border-radius: 16px`, `padding: 20px 24px`.
  - Eyebrow: `HOME SECURITY STATUS` (Font-size: ~11px, Bold uppercase, Letter-spacing: `1px`, Color: `#38BDF8`).
  - Status text: `All systems are online` (Font-size: ~17px, Font-weight: 600, Color: `#FFFFFF`).
  - Badge / Chip: Pill shape (`border-radius: 9999px`, `background: rgba(34, 197, 94, 0.15)`, `padding: 4px 10px`).
    - Green status indicator dot (`width: 6px`, `height: 6px`, `border-radius: 50%`, `background: #22C55E`).
    - Label: `Protected` (Font-size: ~12px, Font-weight: 500, Color: `#22C55E` / `#4ADE80`).

---

### 3. Common Left Panel Header & Footer
*Appears on all 5 screens:*
- **Top Header Bar:**
  - **Brand Logo (Top Left):**
    - Icon: Rounded square badge (`width: 38px`, `height: 38px`, `border-radius: 10px`, `background: #2563EB`) with minimalist white line-art house icon inside.
    - Title: `DOMIQ` (Font-size: ~18px, Font-weight: 800, Color: `#0F172A`, letter-spacing: `-0.01em`).
    - Subtitle: `SMART HOME` (Font-size: ~9px, Font-weight: 700, Uppercase, Letter-spacing: `1.5px`, Color: `#64748B`).
  - **Theme Toggle (Top Right):**
    - Pill button (`background: #FFFFFF`, `border: 1px solid #E2E8F0`, `border-radius: 20px`, `padding: 4px 12px`, `height: 30px`).
    - Icon: Moon outline icon (`width: 14px`, `height: 14px`, color `#334155`).
    - Text: `Dark` (Font-size: ~12px, Font-weight: 500, Color: `#334155`).
- **Footer Fine Print (Bottom Center):**
  - Text: `By continuing, you agree to DOMIQ's Terms of Service and Privacy Policy.`
  - Typography: ~11px, Regular, Color: `#94A3B8`.

---

## Detailed Per-Screen Specifications

### 01 – Login (`node-id=1-2`)
- **Category Badge:** `SECURE ACCOUNT ACCESS` (Font-size: ~11px, Bold, Uppercase, Color: `#0D9488` / `#059669` emerald-teal).
- **Heading:** `Welcome back` (Font-size: ~30px, Bold, Color: `#0F172A`).
- **Subheading:** `Sign in to manage your smart home securely.` (Font-size: ~14px, Color: `#64748B`).
- **Form Fields:**
  1. **Field 1:**
     - Label: `Email address` (Font-size: ~13px, Semi-bold, Color: `#1E293B`).
     - Input: Background `#F1F5F9`, border-radius `8px`, height `46px`, padding `0 16px`.
     - Placeholder: `you@example.com` (Color: `#94A3B8`).
  2. **Field 2:**
     - Label: `Password` (Font-size: ~13px, Semi-bold, Color: `#1E293B`).
     - Input: Background `#F1F5F9`, border-radius `8px`, height `46px`, padding `0 16px`.
     - Placeholder: `Enter your password` (Color: `#94A3B8`).
- **Options Row (Flex justify-between):**
  - Left: Checkbox `Remember me` (Square `16px × 16px`, border `1px solid #CBD5E1`, border-radius `4px`; label color `#334155`, font-size `13px`).
  - Right: Link `Forgot password?` (Color `#2563EB`, font-size `13px`, font-weight 500).
- **Primary Button:**
  - Text: `Sign in`
  - Styling: `background: #2563EB`, text `#FFFFFF`, font-weight `600`, font-size `15px`, height `46px`, border-radius `8px`, width `100%`.
- **Navigation Link:**
  - Text: `Don't have an account? ` (Color `#64748B`) + `Create account` (Color `#2563EB`, font-weight `600`).

---

### 02 – Sign Up (`node-id=5-2`)
- **Category Badge:** `SECURE ACCOUNT ACCESS` (Font-size: ~11px, Bold, Uppercase, Color: `#0D9488`).
- **Heading:** `Create your DOMIQ account` (Font-size: ~28px, Bold, Color: `#0F172A`).
- **Subheading:** `Secure access to your smart home, all in one place.` (Font-size: ~14px, Color: `#64748B`).
- **Form Fields:**
  1. **Field 1:**
     - Label: `Full name`
     - Placeholder: `Enter full name`
  2. **Field 2:**
     - Label: `Email address`
     - Placeholder: `Enter email address`
  3. **Field 3:**
     - Label: `Password`
     - Placeholder: `Enter password`
  4. **Field 4:**
     - Label: `Confirm password`
     - Placeholder: `Confirm password`
  - *All inputs share identical styling: background `#F1F5F9`, border-radius `8px`, height `46px`, padding `0 16px`.*
- **Primary Button:**
  - Text: `Create account`
  - Styling: `background: #2563EB`, text `#FFFFFF`, font-weight `600`, font-size `15px`, height `46px`, border-radius `8px`, width `100%`.
- **Navigation Link:**
  - Text: `Return to ` (Color `#64748B`) + `sign in` (Color `#2563EB`, font-weight `600`).

---

### 03 – Forgot Password (`node-id=5-32`)
- **Category Badge:** `SECURE ACCOUNT ACCESS` (Color: `#0D9488`).
- **Heading:** `Reset your password` (Font-size: ~28px, Bold, Color: `#0F172A`).
- **Subheading:** `We'll send a secure reset link to your email.` (Font-size: ~14px, Color: `#64748B`).
- **Form Field:**
  1. **Field 1:**
     - Label: `Email address`
     - Placeholder: `Enter email address`
- **Primary Button:**
  - Text: `Send reset link`
  - Styling: `background: #2563EB`, text `#FFFFFF`, font-weight `600`, font-size `15px`, height `46px`, border-radius `8px`, width `100%`.
- **Navigation Link:**
  - Text: `Return to ` (Color `#64748B`) + `sign in` (Color `#2563EB`, font-weight `600`).

---

### 04 – Reset Password (`node-id=5-53`)
- **Category Badge:** `SECURE ACCOUNT ACCESS` (Color: `#0D9488`).
- **Heading:** `Create a new password` (Font-size: ~28px, Bold, Color: `#0F172A`).
- **Subheading:** `Choose a strong, unique password for your account.` (Font-size: ~14px, Color: `#64748B`).
- **Form Fields:**
  1. **Field 1:**
     - Label: `New password`
     - Placeholder: `Enter new password`
  2. **Field 2:**
     - Label: `Confirm new password`
     - Placeholder: `Confirm new password`
- **Primary Button:**
  - Text: `Save new password`
  - Styling: `background: #2563EB`, text `#FFFFFF`, font-weight `600`, font-size `15px`, height `46px`, border-radius `8px`, width `100%`.
- **Navigation Link:**
  - Text: `Return to ` (Color `#64748B`) + `sign in` (Color `#2563EB`, font-weight `600`).

---

### 05 – Email Verification (`node-id=5-77`)
- **Category Badge:** `SECURE ACCOUNT ACCESS` (Color: `#0D9488`).
- **Heading:** `Verify your email` (Font-size: ~28px, Bold, Color: `#0F172A`).
- **Subheading:** `Enter the six-digit code sent to your inbox.` (Font-size: ~14px, Color: `#64748B`).
- **Form Field:**
  1. **Field 1:**
     - Label: `Verification code`
     - Placeholder: `Enter the 6-digit code`
- **Primary Button:**
  - Text: `Verify email`
  - Styling: `background: #2563EB`, text `#FFFFFF`, font-weight `600`, font-size `15px`, height `46px`, border-radius `8px`, width `100%`.
- **Navigation Link:**
  - Text: `Return to ` (Color `#64748B`) + `sign in` (Color `#2563EB`, font-weight `600`).

---

## Design System Tokens Summary (Ready for CSS / Tailwind)
- **Colors:**
  - Primary CTA Blue: `#2563EB` (Tailwind `blue-600`) / Hover: `#1D4ED8` (`blue-700`)
  - Hero Background Dark Navy: `#0B192C` (or `#0F172A` `slate-900`)
  - Accent Cyan / Light Blue: `#38BDF8` (`sky-400`) / `#00F5D4`
  - Eyebrow Teal: `#0D9488` (`teal-600`)
  - Status Success Green: `#22C55E` (`green-500`) / Chip bg: `rgba(34, 197, 94, 0.15)`
  - Form Card Background: `#FFFFFF`
  - Field Input Background: `#F1F5F9` (`slate-100`)
  - Headings / Dark Text: `#0F172A` (`slate-900`)
  - Body / Subtext: `#64748B` (`slate-500`)
  - Placeholders: `#94A3B8` (`slate-400`)
  - Borders: `#E2E8F0` (`slate-200`)
- **Border Radius:**
  - Form Inputs: `8px` (`rounded-lg`)
  - Buttons: `8px` (`rounded-lg`)
  - Status Card: `16px` (`rounded-2xl`)
  - Theme Toggle & Badges: `9999px` (`rounded-full`)
- **Spacing:**
  - Form width: `400px` centered inside the 720px left panel.
  - Spacing between fields: `16px` (`gap-4`).
  - Spacing between form header and fields: `28px`.
  - Spacing between fields and primary button: `24px`.
  - Spacing between button and return link: `16px`.
</SYSTEM_MESSAGE>