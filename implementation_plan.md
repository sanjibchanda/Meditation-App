# Implementation Plan - Night-Shift Meditation App

A premium mobile-only meditation application designed specifically to improve the mental and physical well-being of night-shift workers (nurses, doctors, security personnel, etc.). The design targets a high-end, Headspace-like dark theme with glassmorphic cards, smooth page transitions, and Tailwind CSS.

## User Review Required

> [!IMPORTANT]
> - **Screen Dimensions**: This app is designed *strictly* for mobile widths (max 480px). On desktop screens, it will center itself nicely with a premium mobile frame mockup to mimic a real phone.
> - **Routing Architecture**: A central React Router DOM setup will handle the transitions between onboarding steps (`/onboarding/*`), setup profile pages (`/setup/*`), authentication (`/login`, `/signup`), and the main dashboard views (`/home`, `/explore`, `/library`, `/profile`, `/settings`).
> - **State Management**: All state (auth, onboarding steps, user profile, completed sessions, mood tracking) is persisted in LocalStorage via a unified Context API provider, enabling a fully functional demo experience.

## Open Questions
- *None at this stage. The mockup, route definition, and step-by-step requirements are fully specified.*

---

## Proposed Changes

We will create a Vite-based React 19 project, configure Tailwind CSS, install packages, and structure the application as follows:

### 1. Project Initialization & Setup
- **Vite React Template**: Initialize in `./` using JavaScript.
- **Dependencies**: Install React Router DOM, Framer Motion, React Hook Form, Zod, and Lucide React.
- **Tailwind CSS**: Set up Tailwind v3/v4 to support the custom color palette:
  - Background: `#060816`
  - Card: `#121C34`
  - Surface: `#10192E`
  - Primary: `#7C5CFC`
  - Primary Hover: `#8B6DFF`
  - Accent: `#A78BFA`
  - Border: `rgba(255,255,255,0.08)`
  - Text: `#FFFFFF`
  - Secondary Text: `#B7BDD3`
- **Fonts**: Integrate Inter and Poppins fonts via HTML head or Google Fonts CSS import.

### 2. Base Shell & Core Components
- **Index CSS**: Add customized base layers, glassmorphism utilities, scrollbars, and phone frame borders.
- **Layout System**: Create an `AppLayout` wrapper that centers the application at `max-w-[480px]` and applies mobile-only proportions.
- **UI Components**:
  - `Button`: Framer motion animated scale-on-press button.
  - `Card`: Glassmorphic styled cards with borders.
  - `Input`: Dynamic labeled forms fields.
  - `Checkbox` & `Toggle`: Tailored controls.
  - `BottomNav`: Custom navigation layout for Home, Explore, Sleep (Library), and Profile.
  - `Toast` & `Loader`: Custom notifications and loading states.
  - `Progress`: Dynamic progress indicators for setup steps.

### 3. Context & Persistence (State Management)
- **`AppContext`**: Create `src/context/AppContext.jsx` to store:
  - `isAuthenticated`: (boolean)
  - `user`: `{ name, role, schedule, goals, sessionLength, preferences, reminders }`
  - `onboardingCompleted`: (boolean)
  - `streak`: (number)
  - `history`: (completed sessions list)
  - `currentMood`: (string)
  - `quickActions`: (recently played or favorited sessions)
- Synchronize all changes automatically with `localStorage`.

### 4. Page Architecture
We will implement 17 views mapped as routes:
- **Onboarding Route Group (`/onboarding`)**:
  - `/` (Welcome) - Illustration, heading, description, next.
  - `/onboarding/benefits` - Visualizing benefits (Lotus Pose with float tags).
  - `/onboarding/start` - "Let's Begin" prompt with sign-in helper link.
- **Setup Route Group (`/setup`)**:
  - `/setup/profile` - Name, occupation role select (Nurse, Doctor, Security, Support, Factory Worker, Other).
  - `/setup/schedule` - Work schedule selection (Night, Evening, Rotating, Day Shift).
  - `/setup/goals` - Multi-select goals (Sleep Better, Reduce Stress, Focus, etc.).
  - `/setup/session` - Quick duration select (5, 10, 15, 20 mins).
  - `/setup/preferences` - Content preference cards (Meditations, Sleep Stories, Breathing, Soundscapes).
  - `/setup/reminders` - Shift-relative reminder toggles (Before Shift, During Break, After Shift).
  - `/setup/success` - "You're all set" success page featuring recommendation and CTA.
- **Authentication Route Group**:
  - `/login` - Local account access, Google/Apple mock integrations, React Hook Form + Zod verification.
  - `/signup` - Registration with full field checks.
- **Dashboard Route Group**:
  - `/home` - Home dashboard with personalized greetings, daily quotes, meditation streak, sleep statistics, mood selector, night-shift tips, categories, and quick sessions.
  - `/explore` - Rich category filter, search filters, and audio player triggers.
  - `/library` - User favorites, historical charts, custom playlists.
  - `/profile` - Personalized statistics, custom goals, and achievements.
  - `/settings` - Theme details, edit preferences, reset option.

### 5. Media & Assets
- We will code responsive SVGs or generate placeholder assets using `generate_image` for the main illustrations (Welcome illustration, Lotus Meditation illustration, Starry Night Success illustration).
- Include high-fidelity audio player interface (fully integrated mock audio player at the bottom or as a overlay sheet) that lets users actually "play" any session with beautiful visualizers, play/pause controls, progress bar, and timer.

---

## Verification Plan

### Automated Checks
- Verify Vite compilation: `npm run build` should complete without error.
- Verify Tailwind stylesheet loads correctly.

### Manual Verification
- Visual design verification matching the mockups exactly.
- Verify route protection (redirecting unauthorized users to onboarding/login and onboarding-completed users to home).
- Run full forms checking on registration.
- Verify LocalStorage values write/retrieve successfully.
