# Shajar Hope Alliance - NGO React App

**Live URL:** [Insert Vercel/Firebase Live URL Here]  
**GitHub Repository:** [Insert GitHub Repo Link Here]

## Overview
This is a modern React Single Page Application (SPA) built for the Shajar Hope Alliance NGO. It features dynamic routing with `react-router-dom` and a fully functional CRUD interface powered by Firebase Firestore.

## Features Completed
1. **SPA Routing**:
   - Implemented `react-router-dom` for seamless navigation without page reloads.
   - Routes: `/`, `/about`, `/contact`, `/manage`, `/campaigns`, `/campaigns/new`, `/campaigns/:id`, `/campaigns/:id/edit`.
   - Consistent `Navbar` and `Footer` layout across the app.
   
2. **Firebase Firestore CRUD**:
   - **Create**: Add new campaigns via a form (`/campaigns/new`).
   - **Read (All)**: View all campaigns in a dynamic card layout (`/campaigns`).
   - **Read (Single)**: View campaign details using dynamic routing (`/campaigns/:id`).
   - **Update**: Edit existing campaigns and pre-fill form data (`/campaigns/:id/edit`).
   - **Delete**: Remove campaigns with immediate UI updates.

## Tech Stack
- **React 19**
- **Vite**
- **React Router DOM v7**
- **Firebase v11** (Firestore)
- **Tailwind CSS** (for styling)

## Setup Instructions

1. **Install Dependencies**
   ```bash
   cd ngo-react
   npm install
   ```

2. **Firebase Configuration**
   - Create a project on [Firebase Console](https://console.firebase.google.com/).
   - Add a Web App and copy the configuration.
   - Open `src/firebase/firebaseConfig.js` and replace the placeholder `firebaseConfig` object with your actual keys.
   - Enable **Firestore Database** in test mode (or configure appropriate security rules).

3. **Run Locally**
   ```bash
   npm run dev
   ```

## Deployment (Vercel)
1. Run `npm run build` to generate the production bundle.
2. Run `npx vercel` to deploy the app to Vercel via CLI, or connect your GitHub repository directly to Vercel for automatic deployments.
