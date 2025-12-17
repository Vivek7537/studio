# MergeMoments Order Tracker

This is a Next.js application for tracking design orders, built with Firebase and enhanced with GenAI capabilities.

## Getting Started

### 1. Prerequisites

- Node.js and npm/yarn/pnpm
- A Firebase project

### 2. Environment Setup

Create a `.env.local` file in the root of your project and add your Firebase project configuration keys. You can get these from your Firebase project settings.

```
# Firebase Config
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Genkit/Google AI
GOOGLE_API_KEY=
```

### 3. Install Dependencies

Install the project dependencies:

```bash
npm install
```

### 4. Run the Development Server

You can run the Next.js app and the Genkit AI flows concurrently.

To run the Next.js frontend:
```bash
npm run dev
```

To run the Genkit AI flows in a separate terminal:
```bash
npm run genkit:watch
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Firebase Setup

This project is configured to use Firebase for Authentication, Firestore, and Storage.

### Authentication

The app uses Firebase Authentication with email and password. To enable role-based access control (OWNER, LEAD_DESIGNER, DESIGNER), you should set up custom claims for your users.

### Firestore

**Data Structure:**
The app uses `users` and `orders` collections. You'll need to create seed data or use the application to populate your database.

**Security Rules:**
You must configure Firestore security rules to control data access based on user roles. A basic example is provided below. Add this to `firestore.rules` in your Firebase project.

```
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    // Helper function to check user role from custom claims
    function getRole() {
      return request.auth.token.role;
    }

    // Users can read their own profile, Owners can read any
    match /users/{userId} {
      allow read: if request.auth.uid == userId || getRole() == 'OWNER';
      allow write: if getRole() == 'OWNER'; // Only Owners can create/update user roles
    }

    match /orders/{orderId} {
      // OWNERs and LEAD_DESIGNERs can read all orders
      // DESIGNERs can only read orders assigned to them
      allow read: if getRole() == 'OWNER' || getRole() == 'LEAD_DESIGNER' || resource.data.assignedDesignerId == request.auth.uid;

      // OWNERs and LEAD_DESIGNERs can create and update any order
      allow create, update: if getRole() == 'OWNER' || getRole() == 'LEAD_DESIGNER';

      // DESIGNERs can only update status and notes on their assigned orders
      allow update: if getRole() == 'DESIGNER'
                    && resource.data.assignedDesignerId == request.auth.uid
                    && request.resource.data.keys().hasOnly(['status', 'notes', 'completedAt', 'activityLog']);
    }
  }
}
```

### Cloud Functions

The application is designed to use Cloud Functions for two key automations:
1.  **Due Date Reminders:** A scheduled function to run daily, check for orders due in the next 24 hours, and send notifications.
2.  **Overdue Escalations:** A scheduled function to run frequently (e.g., every hour), identify overdue orders, and trigger notifications to leads and owners.

You will need to write and deploy these functions to your Firebase project.
