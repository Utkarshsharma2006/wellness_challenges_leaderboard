# wellness_challenges_leaderboard
# 🌿 Wellness Challenges & Leaderboard Experience

### Build Healthy Habits. Track Your Progress. Challenge Yourself.

A modern, interactive, and personalized health-tech wellness platform designed to encourage healthier lifestyles through daily activity tracking, community challenges, gamification, and transparent performance analytics.

Built using **React 19, Vite, Tailwind CSS, Recharts, Framer Motion, and Lucide React**, the application combines a clean emerald-green and teal interface with smooth animations, dynamic dashboards, personalized fitness goals, and a rule-based anomaly detection engine.

The platform starts with a completely clean state, allowing every visitor to create their own participant profile, customize wellness targets, join challenges, record activities, and compete on the community leaderboard.

---

## ✨ Key Features

### 👤 1. Personalized Participant Profiles

Create and customize your own wellness identity directly from the application.

- **Participant Name:** Display your name dynamically throughout the dashboard and leaderboard.
- **City / Region:** Add your location and personalize your participant profile.
- **Personal Bio & Mantra:** Describe your fitness goals, wellness motivation, or personal mantra.
- **Avatar Themes:** Choose from five vibrant gradient themes:
  - Emerald
  - Teal
  - Indigo
  - Rose
  - Amber
- **Automatic Initials:** Generate personalized avatar initials from your name.
- **Custom Daily Targets:** Configure your own wellness goals.

Default daily targets:

| Wellness Metric | Default Target |
|---|---:|
| Daily Steps | 10,000 steps |
| Active Cardio | 45 minutes |
| Hydration | 8 glasses |
| Sleep Rest | 8 hours |

All customized targets immediately update the dashboard progress rings, KPI indicators, and participant statistics.

### 📊 2. Interactive Wellness Dashboard

A personalized dashboard that provides a complete overview of daily wellness performance.

- Four animated circular progress rings.
- Daily steps, active cardio, hydration, and sleep tracking.
- Dynamic KPI statistics.
- Weekly activity trend visualization.
- Seven-day performance charts.
- Active challenge progress previews.
- Personalized dashboard greeting.
- Quick access to profile customization and activity logging.

### 🎯 3. Wellness Challenges

Explore and participate in a curated collection of 10 wellness challenges.

Features include:

- Searchable challenge catalogue.
- Category-based filtering.
- Difficulty-level filtering.
- Challenge enrollment.
- Active and completed challenge tracking.
- Visual progress indicators.
- Challenge completion rewards.

Challenges encourage consistency and make everyday wellness activities more engaging.

### 💪 4. Activity Tracking & Progress Management

Record and manage your daily wellness activities.

Supported activity metrics:

- Daily steps.
- Active cardio duration.
- Water intake.
- Sleep duration.

Additional capabilities:

- Add custom activity records.
- View activity history.
- Edit existing activity entries.
- Delete activity records.
- Input validation and data limits.
- Real-time anomaly warnings.
- Seven-day activity statistics.

### 🏆 5. Community Leaderboard

A competitive leaderboard that ranks participants based on a deterministic scoring system.

Features include:

- Top-three participant podium.
- Dynamic participant rankings.
- Personalized leaderboard entries.
- Search and filtering.
- Multi-column sorting.
- Challenge completion statistics.
- Total active minutes.
- Seven-day steps comparison.
- Participant anomaly audit modal.

**Demo Mode:** Seed 20 demo competitors to test leaderboard rankings, podiums, sorting, and participant comparisons.

### 🛡️ 6. Rule-Based Anti-Cheat Anomaly Detection

The application includes a heuristic-based anomaly detection engine designed to identify statistically unusual or potentially implausible activity records.

The detection engine evaluates activity records using predefined thresholds and logical consistency checks.

| Detection Rule | Threshold | Flag Status |
|---|---|---|
| Extreme Step Ceiling | More than 55,000 steps/day | Requires Review (High) |
| High Step Ceiling | More than 45,000 steps/day | Unusual Activity (Medium) |
| Extreme Active Duration | More than 800 minutes/day | Requires Review (High) |
| Impossible Step Cadence | More than 12,000 steps in 45 minutes or less, exceeding 300 steps/minute | Requires Review (High) |
| Time Conflict | Active hours + sleep hours exceed 24 hours | Unusual Activity (Medium) |
| Overnight Spike | More than 40,000 additional steps compared with the previous day | Unusual Activity (Low) |

The anomaly detection engine provides:

- Rule-based activity validation.
- Statistical threshold checks.
- Detection of unusual daily activity spikes.
- Time-budget consistency checks.
- Real-time activity warnings.
- Participant-level anomaly auditing.

**Note:** These are heuristic indicators, not proof of fraudulent activity or medical assessments. Flagged records require human review.

---

## 🧮 Transparent Scoring System

The platform uses a deterministic scoring algorithm to calculate participant rankings.

### Overall Score Formula

**Total Score = Daily Activity Points + Challenge Completion Bonus + Streak Bonus**

Mathematically:

Total Score = Σ DailyScore(d) + (Completed Challenges × 250) + (Streak Days × 25)

### Daily Activity Scoring

| Activity | Scoring Rule | Maximum Daily Points |
|---|---|---:|
| Steps | 1 point per 100 steps | 300 |
| Active Cardio | 2 points per minute | 240 |
| Hydration | 10 points per glass up to 8 glasses, plus 5 bonus points per additional glass up to 10 | 90 |
| Sleep Rest | 10 points per hour | 90 |

### Bonus Points

| Achievement | Bonus Points |
|---|---:|
| Completed Challenge | +250 |
| Each Active Streak Day | +25 |

### Scoring Rules

- Activity points are calculated independently for each unique calendar day.
- Duplicate entries for the same day cannot independently generate additional daily scoring opportunities.
- Daily metric points have predefined maximum caps.
- Challenge completion rewards are added to the total score.
- Streak bonuses reward consistent participation.
- The scoring calculation is deterministic and reproducible.

### Deterministic Leaderboard Tie-Breakers

When two participants have the same total score, rankings are determined using the following order:

1. Completed Challenges — Descending.
2. Total Active Minutes — Descending.
3. Total Seven-Day Steps — Descending.
4. Participant Name — Alphabetical Ascending.

---

## 🧪 Self-Testing Guide

The application starts with zero preloaded activity logs and zero preloaded participants.

You can test the complete experience yourself.

### Step 1: Create Your Profile

- Open the application.
- Click the profile badge in the top navigation.
- Alternatively, select **Edit Profile & Goals** from the dashboard.
- Enter your name, city, personal bio, and wellness targets.
- Choose your preferred avatar gradient.

### Step 2: Join Wellness Challenges

- Navigate to the Challenges page.
- Explore the available challenges.
- Search or filter by category and difficulty.
- Click Join Challenge to enroll.

### Step 3: Log Your Activities

- Navigate to My Progress.
- Open the activity logging form.
- Enter your daily steps, cardio minutes, hydration, and sleep duration.
- Save your activity record.

### Step 4: Verify Dashboard Updates

Observe how the following components update automatically:

- Four circular progress rings.
- Daily KPI statistics.
- Seven-day activity trend chart.
- Challenge progress bars.
- Participant leaderboard entry.

### Step 5: Test Anomaly Detection

Try entering an unusually high activity value, such as:

**62,000 daily steps**

The application should identify the record and display the corresponding statistical anomaly warning.

### Step 6: Test the Leaderboard

- Open the Leaderboard page.
- Click **+ Seed 20 Demo Competitors**.
- Explore participant rankings and podium positions.
- Test search, filtering, and sorting.
- Open the anomaly audit modal.

### Step 7: Reset Application Data

Use the Reset option in the top navigation to clear locally stored application data and return to a clean state.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based frontend development |
| Vite | Development server and build tooling |
| Tailwind CSS v3 | Utility-first responsive styling |
| Recharts | Interactive charts and analytics |
| Framer Motion | Smooth animations and transitions |
| Lucide React | Modern interface icons |
| JavaScript | Application logic and functionality |
| localStorage API | Persistent client-side data storage |
| JSON | Challenge definitions and initial datasets |

### Additional Implementation Details

- Responsive component-based architecture.
- Reusable SVG progress rings.
- Dynamic profile customization.
- Deterministic scoring calculations.
- Rule-based anomaly detection.
- Form validation and input limits.
- Versioned localStorage management.
- In-memory fallback for storage operations.
- Animated notifications and interactive UI elements.

---

## 📁 Project Architecture

```text
wellness_challenges_leaderboard/
│
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
│
└── src/
    │
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    │
    ├── hooks/
    │   └── useLocalStorage.js
    │
    ├── data/
    │   ├── challenges.json
    │   ├── activities.json
    │   └── participants.json
    │
    ├── utils/
    │   ├── storage.js
    │   ├── scoring.js
    │   ├── anomalyDetection.js
    │   ├── validation.js
    │   ├── progress.js
    │   └── leaderboard.js
    │
    ├── pages/
    │   ├── Dashboard.jsx
    │   ├── Challenges.jsx
    │   ├── MyProgress.jsx
    │   ├── Leaderboard.jsx
    │   └── NotFound.jsx
    │
    └── components/
        │
        ├── layout/
        │   ├── Navbar.jsx
        │   └── PageHeader.jsx
        │
        ├── profile/
        │   └── ProfileModal.jsx
        │
        ├── dashboard/
        │   ├── StatCard.jsx
        │   ├── ActivityChart.jsx
        │   └── ChallengePreview.jsx
        │
        ├── challenges/
        │   ├── ChallengeCard.jsx
        │   └── ChallengeFilters.jsx
        │
        ├── progress/
        │   ├── ProgressRing.jsx
        │   ├── ActivityForm.jsx
        │   └── ActivityHistory.jsx
        │
        ├── leaderboard/
        │   ├── LeaderboardTable.jsx
        │   └── LeaderboardFilters.jsx
        │
        └── common/
            ├── Button.jsx
            ├── Badge.jsx
            ├── EmptyState.jsx
            └── Toast.jsx
```

### Core Utility Modules

| Module | Responsibility |
|---|---|
| storage.js | Versioned localStorage management |
| scoring.js | Daily scoring formula and tie-breakers |
| anomalyDetection.js | Rule-based anomaly detection |
| validation.js | Input validation and limits |
| progress.js | Challenge milestones and weekly statistics |
| leaderboard.js | Participant aggregation and ranking |

---

## 🚀 Installation & Setup

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- npm
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd wellness_challenges_leaderboard
```

### 3. Install Dependencies

```bash
npm install --legacy-peer-deps
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

Typically:

```text
http://localhost:5173
```

### 5. Build for Production

```bash
npm run build
```

---

## 🎨 UI & Design Philosophy

The platform follows a modern health-tech visual identity.

**Design Highlights:**

- Emerald green and teal color palette.
- Clean, minimal, and modern dashboard.
- Fluid typography and balanced spacing.
- Animated circular progress indicators.
- Interactive data visualizations.
- Smooth page transitions.
- Responsive navigation.
- Modern gradient avatars.
- Accessible and reusable interface components.
- Consistent empty states and feedback notifications.

The primary design objective is to make wellness tracking intuitive, visually engaging, and motivating.

---

## 🔐 Data & Privacy

- The application starts without preloaded participant or activity records.
- Participant profiles and activity logs are stored locally.
- localStorage provides persistence between browser sessions.
- An in-memory fallback supports storage operations when persistent storage is unavailable.
- The application is designed as a client-side wellness experience.

**Important:** This project does not currently represent a production medical platform. Activity data is self-reported, anomaly detection is heuristic, and the leaderboard is intended for demonstration and gamification purposes.

---

## 🌱 Future Enhancement Possibilities

Potential future improvements include:

- Backend integration and cloud database support.
- Secure user authentication.
- Real-time community leaderboards.
- Social challenges and participant interactions.
- Wearable device integration.
- Advanced analytics and personalized insights.
- Improved anomaly detection using statistical or machine-learning models.
- Admin dashboard for challenge management.
- Achievement badges and reward systems.
- Progressive Web App support.

---

## 🎯 Project Objectives

This project demonstrates the practical implementation of:

- Modern React application architecture.
- Component-based frontend development.
- State management and browser storage.
- Interactive dashboards and data visualization.
- Gamification and leaderboard algorithms.
- Deterministic scoring systems.
- Form validation and CRUD operations.
- Rule-based anomaly detection.
- Responsive UI development.
- User personalization and dynamic interfaces.

---

## 👨‍💻 About the Project

**Wellness Challenges & Leaderboard Experience** is a community-oriented wellness platform that combines fitness tracking, healthy habit formation, gamification, and transparent performance evaluation.

It is designed to demonstrate how modern frontend technologies can be used to create an engaging, interactive, and data-driven wellness experience.

---

### ⭐ Support

If you find this project interesting, consider giving the repository a star ⭐ on GitHub.

**Build Consistency. Track Progress. Stay Healthy.** 🌿
