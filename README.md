# Nightshift Calm 🌙

A premium, mobile-first meditation and sleep optimization application custom-built for night-shift workers. It helps nurses, doctors, security personnel, and other nighttime heroes wind down, manage shift fatigue, transition to deep daytime sleep, and log their mindfulness journeys.

## 📱 Design & User Experience
- **Apple Health / Headspace Style**: Minimalist styling featuring custom dark mode tones, glassmorphism card highlights, and soft color gradients.
- **Mobile-First Shell**: The app centers itself automatically at `max-w-[480px]` with subtle device shadows on desktop views. It contains a mock system status bar with Wi-Fi, battery, and cellular signals for a complete native feel.
- **Universal Audio Player**: Built-in, fully interactive audio playback engine with speed controllers (1x, 1.25x, 1.5x, 2x), interactive scrubbing, and an animated **Deep Breathing Guide Ring** ("Inhale", "Hold", "Exhale") using Framer Motion.

---

## 🛠️ Technology Stack
- **Framework**: React 19 (Functional Hooks architecture)
- **Bundler**: Vite 8
- **Styling**: Tailwind CSS v4 (with custom `@theme` variables, glassmorphic utilities, and custom scrollbars)
- **Routing**: React Router DOM (with protected shields between guest, setup, and dashboard states)
- **Animations**: Framer Motion (page transitions, float animations, tap scales, and expand/collapse sheets)
- **Forms & Schema**: React Hook Form + Zod validation (used in login and signup credentials verification)
- **State Persistence**: Context API synced seamlessly with `localStorage`
- **Icons**: Lucide React

---

## 📂 Project Directory Structure
```
src/
├── assets/         # Project assets (Vite and React SVGs)
├── components/     # Reusable UI controls
│   ├── AudioPlayer.jsx    # Universal audio player & breathing coach
│   ├── BottomNav.jsx      # Mobile tab bar with active indicator animations
│   ├── Button.jsx         # Custom buttons with Framer Motion click feedback
│   ├── Card.jsx           # Premium glassmorphic cards
│   ├── Checkbox.jsx       # Custom checkboxes with check icons
│   ├── Input.jsx          # Input fields with React Hook Form forwards refs and eye-toggles
│   ├── ProgressBar.jsx    # Onboarding setup progress indicator bar
│   ├── RadioCard.jsx      # Customizable horizontal list / vertical role selector card
│   └── Toggle.jsx         # Smooth toggle switch card for reminders
├── context/
│   └── AppContext.jsx     # Central State Sync (authentication, profile, streaks, play states)
├── layouts/
│   └── AppLayout.jsx      # Mobile-centered shell wrapper with clock and status bar mockup
├── pages/
│   ├── onboarding/        # Steps 1-3: Welcome, Benefits (meditating float tags), Ready
│   ├── setup/             # Steps 4-10: Profile, Schedule, Goals, Session, Prefs, Reminders, Success
│   ├── auth/              # Step 11: Zod-validated Login & Signup views
│   ├── dashboard/         # Step 12: Home dashboard, Explore (search & filters), Library (Favorites)
│   └── profile/           # User Stats achievements dashboard, Settings preferences reset
├── routes/
│   └── AppRoutes.jsx      # Dynamic path redirects and route-shielding
├── services/
│   └── mockData.js        # High-quality quotes, shift guidelines, achievements, and sessions
├── styles/
│   └── index.css          # Tailwind imports, custom theme variables, and scrollbar layouts
├── App.jsx                # Global App wrapper importing Providers and Routes
└── main.jsx               # Entry mount
```

---

## 🚀 Getting Started

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### Installation
1. Clone or copy the project files to your directory.
2. In the project root folder, install dependencies:
   ```bash
   npm install
   ```

### Local Development Server
Start the Vite local development server:
```bash
npm run dev
```
Open your browser and navigate to the address listed in your terminal (typically `http://localhost:5173`).

### Production Build
Compile the application for distribution:
```bash
npm run build
```
This builds optimized HTML, CSS, and JS chunks under the `dist/` folder.
