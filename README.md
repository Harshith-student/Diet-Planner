# Diet Planner

A comprehensive and personalized Diet Planner application built using React and Firebase. This application empowers users to manage their daily dietary habits, generating customized diet plans from a set of rules and an advanced AI Meal Planner. It tracks daily adherence, visualizes progress, and provides a polished UI with dark mode support.

## Problem Statement

Managing a healthy diet and tracking daily habits can be overwhelming without a structured and personalized approach. While generalized diet plans exist, they often fail to adapt to individual preferences or constraints. Users struggle to consistently track their food intake, adapt their meals to what's available (like a specific menu), and analyze their long-term health progress. 

This Diet Planner solves these issues by combining rule-based health tracking, progress visualization, and AI capabilities to parse user-provided menus, delivering an intelligent and highly personalized dieting companion.

## Features

- **Personalized Onboarding:** Users define their health metrics and goals to get an initial set of diet guidelines.
- **AI-Powered Meal Planner:** Upload pictures of food menus to instantly receive customized dietary recommendations tailored to your goals.
- **Daily Check-ins & Habit Tracking:** Log daily adherence to dietary goals.
- **Progress Tracking & Analytics:** Visualize weight and adherence trends through dynamic, interactive charts.
- **Secure Authentication:** User accounts and personal data are securely managed.
- **Responsive & Premium UI:** A dynamic and visual-heavy aesthetic built with Tailwind CSS, including interactive elements, robust responsive design, and smooth transitions.
- **Light & Dark Mode:** A persistent, user-toggled theme that dynamically updates the entire application environment.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, React Router DOM, Lucide React (Icons)
- **Data Visualization:** Recharts
- **Backend & Auth:** Firebase (Authentication, Firestore Database)
- **AI Integration:** Google Generative AI (Gemini) / OpenRouter (for Vision API analysis)

## Setup Instructions

Follow these steps to set up the project locally:

### 1. Clone the repository
```bash
git clone https://github.com/Harshith-student/Diet-Planner.git
cd Diet-Planner
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables Configuration
Duplicate or create a `.env.local` file at the root of the project and add your respective API keys for Firebase and your chosen AI models.

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# AI API (Gemini / OpenRouter depending on configuration)
VITE_GEMINI_API_KEY=your_gemini_or_openrouter_api_key
```

### 4. Run the development server
```bash
npm run dev
```

The application will be accessible at `http://localhost:5173`.
