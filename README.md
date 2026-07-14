# BattleHub - Esports Tournament Management System

BattleHub is a MERN Stack web application designed for organizing, managing, and tracking competitive esports tournaments. It features a futuristic, dark cyberpunk gaming theme, clean layouts, and is fully responsive.

## Technology Stack

- **Frontend**: React.js (Vite), Tailwind CSS, Context API, Axios, React Router, Lucide Icons.
- **Backend**: Node.js, Express.js, Model-View-Controller (MVC) architecture.
- **Database**: MongoDB (Mongoose schemas).
- **Authentication**: JWT (JSON Web Tokens) with cryptographically hashed passwords (bcryptjs).

---

## Features Matrix

1. **User Authentication**:
   - Register (with option to choose Administrator role easily).
   - Secure Login (via JWT & local storage).
   - Profile settings to change passwords and alter avatar URLs.

2. **Tournament Boards**:
   - Live Search bar filtering by tournament name or game title.
   - Admin CRUD controls (Create, Edit, Delete tournaments through interactive modals).
   - One-click Team Registration (for Team Leaders).

3. **Team Management**:
   - Create a team with customizable name, logo URL, and roster player emails.
   - Add/Remove team members.
   - Disband (Delete) team roster.

4. **Leaderboard**:
   - Gold, Silver, and Bronze podium displays for the top 3 teams.
   - Standing table dynamically ranked by Points, Wins, and Matches Played.

5. **Admin Panels**:
   - Tabbed view of all registered Users, Teams, and Tournaments.
   - Account deletion options (moderator actions).
   - Inline score editors to adjust Matches Played, Wins, and Points for any team, instantly recalculating leaderboard standings.

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/) (running locally on `mongodb://127.0.0.1:27017/battlehub` or configure in `backend/.env`)

### Installation & Run

1. **Clone/Download the project workspace.**
2. **Install all dependencies** by running this in the root directory:
   ```bash
   npm run install-all
   ```
3. **Run the local development server**:
   ```bash
   npm run dev
   ```
   *This starts both the Express API server (on port `5000`) and the Vite React server (on port `5173`) concurrently.*

4. **Navigate to the web interface**:
   - URL: [http://localhost:5173](http://localhost:5173)

---

## Testing Guide

1. **Admin Functions**:
   - Register a new user and tick the **"Register as Administrator"** checkbox (or change your role to Administrator in the **Settings** menu at any time).
   - Go to the **Tournaments** page and click **"Add Tournament"** to create a gaming event.
   - Create a few teams to register.
   
2. **User & Team Flow**:
   - Register a standard user (Standard Gamer).
   - Go to the **Team** menu and create a new squad (e.g. *Team Apex*). Add some dummy teammate emails.
   - Navigate to **Tournaments**, find an upcoming cup, and click **"Register Team"**. Confirm the prompt.
   - Go to the **Dashboard** to see your team logo, members roster, and list of registered events.

3. **Scoring & Leaderboard**:
   - Log back into your **Admin** account and click **Admin** in the header.
   - Select the **Teams** tab. You will see *Team Apex*.
   - Click the **Edit** icon next to the team. Change their Matches Played, Wins, and Points (e.g. 5 wins, 50 points). Click **Save**.
   - Go to the **Leaderboard** page to see *Team Apex* top the gold podium!
