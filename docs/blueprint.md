# **App Name**: MergeMoments Order Tracker

## Core Features:

- User Authentication: Secure email/password login system with OWNER, LEAD_DESIGNER, and DESIGNER roles managed by Firebase Authentication.
- Order Management: Create, read, update, and delete orders with fields for client details, order type, attachments, status, assigned designers, and dates.
- Order Assignment and Status Updates: Assign orders to lead designers and designers, change order status, and track activity logs.
- File Upload and Preview: Upload multiple image attachments with thumbnail previews.
- Dashboard and Reporting: Display key order metrics (total, due today, overdue, done this week) with filtering options, plus designer performance metrics like overdue counts and average completion time.
- Automated Notifications: Cloud functions to send in-app and email notifications for order assignments, overdue orders, and reminders, leveraging a tool that decides when or whether notifications need to be escalated
- Security Rules: Implement basic security rules to restrict access based on user roles, ensuring designers can only access their assigned orders using Firestore rules.

## Style Guidelines:

- Primary color: Deep Indigo (#3F51B5) for a professional and reliable feel.
- Background color: Light Grey (#ECEFF1), a muted tone for easy readability and focus on content.
- Accent color: Electric Violet (#8E24AA) for highlighting interactive elements and important notifications.
- Body and headline font: 'Inter', a sans-serif font with a modern and neutral appearance, is used for both headlines and body text.
- Use a consistent set of icons from a library like Material Icons to represent order status, user roles, and actions.
- A clean, grid-based layout is used for the dashboard and order lists to ensure a structured and easy-to-navigate interface.
- Subtle transitions and animations are used to provide feedback on user interactions, such as assigning orders or updating statuses.