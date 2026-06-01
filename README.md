# EntreSkill Hub 🚀

**EntreSkill Hub** is a premium, high-fidelity Skill-to-Startup Single Page Application (SPA) designed to empower skilled individuals (such as bakers, tailors, developers, and photographers) to launch, run, and grow micro-businesses. Built entirely as a zero-config client-side app, it provides a realistic, immersive simulation of a modern SaaS tool.

Live demo capabilities include a collapsible sidebar shell, role-based dashboards, a 5-step onboarding wizard, a simulated AI roadmap generator, an interactive learning library with detailed 2-page articles, calendar booking, a community forum, and an AI chat support box.

---

## ✨ Key Features

- **Role-Based Experience**: Supports **User**, **Mentor**, and **Admin** profiles. The dashboard layout, available sidebar routes, and action items dynamically adjust based on the authorized role.
- **Glassmorphic Login & Registration**: Features a frosted glass layout set against an animated CSS gradient backdrop. Includes full account creation capabilities and credentials validation powered by a persistent local storage database.
- **5-Step Onboarding Wizard**: Guided questionnaire that gathers user skills, interests, locations, start-up budgets, and time availability to pre-configure recommendations.
- **Simulated AI Roadmap Generator**: Enter budget and skill sets to stream a customized 5-phase business execution plan. Tasks are checkable and reward XP points upon completion.
- **High-Fidelity Learning Library**:
  - **Paginated Articles**: Deeply detailed, multi-page (800+ words) guides regarding capital runway math, GST thresholds, WhatsApp Business automation, and fabric sourcing.
  - **Video Playback**: Mock player with play controls, elapsed timers, and progress timeline fill.
  - **Worksheets**: Interactive fillable checklist forms saving answers to the user's business profile.
- **Verified Mentor Directory**: View ratings, bio taglines, and book slots directly using a simulated calendar scheduler.
- **Interactive Community Forum**: Create threads, vote on topics, and reply to posts.
- **AI Business Coach**: Chat console providing instant context-aware advice about business registration and local marketing.
- **MSME Admin Panel**: Approve or reject mentor submissions and resource uploads in real-time.

---

## 📁 Project Structure

```
├── index.html       # Single Page Application HTML shell structure & modals
├── style.css        # Vanilla CSS style sheet defining design tokens & layout
├── app.js           # Client-side JavaScript state controller & router logic
├── run_server.py    # Multi-threaded Python server script (port 8000)
└── README.md        # Project documentation
```

---

## ⚙️ How to Run Locally

Since this platform is designed as a clean, static front-end SPA, it requires no Node.js compilation or `npm install` packages. 

1. Ensure you have **Python 3** installed on your system.
2. Clone this repository to your local machine:
   ```bash
   git clone https://github.com/your-username/entreskill-hub.git
   cd entreskill-hub
   ```
3. Run the multi-threaded server script:
   ```bash
   python run_server.py
   ```
4. Open your web browser and navigate to:
   **https://entreskillshub-f5b448.netlify.app/**

---

## 🔑 Default Accounts (Demo Sandbox)

To experience pre-populated roadmaps, statistics, and queues, you can log in using these default sandbox accounts:

| Role | Email Address | Password |
| :--- | :--- | :--- |
| **User** (Rakesh Kumar) | `aspiring@entreskill.com` | `password123` |
| **Mentor** (Meera Deshmukh) | `meera.d@entreskill.com` | `password123` |
| **Admin** (Platform Manager) | `admin@entreskill.com` | `password123` |

*Alternatively, click **Create Account** to register a fresh, custom user profile!*

---

## 🛠️ Technology Stack

- **Structure**: HTML5 Semantic markup
- **Style**: Modern Vanilla CSS3 (Custom design tokens, Flexbox/Grid, glassmorphism filters, animations)
- **Logic**: ES6 JavaScript (LocalStorage state syncing, dynamic DOM renders)
- **Host**: Python 3 standard library `http.server` (multi-threaded request processor)
