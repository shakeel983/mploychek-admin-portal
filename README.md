# Mploychek Admin Portal

## Project Overview

Mploychek Admin Portal is a standalone Angular internship assignment that delivers a modern dark-themed admin experience. It includes a professional login flow, role-based access for Admin and General User accounts, a responsive dashboard, and a functional user management admin panel.

## Features Implemented

- Responsive admin dashboard with modern cards, charts-style summaries, recent activity, and records table
- Angular Material powered UI with dark enterprise theme
- Standalone Angular architecture with route-based lazy rendering
- Auth flow with login, localStorage session persistence, and logout
- Role-based route protection and access control
- Admin-only access to the admin panel
- CRUD user management with create, edit, delete, and view functionality
- Search/filtering for user records
- Confirmation dialogs for destructive actions
- Snackbar notifications for user feedback
- Async API simulation using RxJS `delay()` to emulate backend latency
- Tailwind-style utility spacing for responsive layout

## Tech Stack

- Angular 21
- Angular Material
- RxJS
- Tailwind CSS utility classes
- TypeScript

## Architecture

This project uses Angular standalone component architecture. Each page and dialog is implemented as a self-contained standalone component, minimizing module dependency complexity and improving clarity.

## Authentication & Role-Based Access

- `Admin` role can access both `/dashboard` and `/admin-panel`
- `General User` can access `/dashboard` only
- Unauthenticated users are redirected to `/login`
- Already logged-in users are redirected away from `/login`
- Session state is stored in `localStorage`

## CRUD Functionality

The admin panel includes:

- Create User
- Edit User
- Delete User
- View Users
- Search and filter by username, role, email, or status
- Role badges and status badges for clearer visual state

## Async API Simulation

Backend-style latency is simulated using RxJS streams and `delay()`. This enables loading spinners and async state handling throughout the dashboard and admin panel.

## Angular Material Usage

The UI uses Angular Material components for:

- Toolbar and layout
- Cards and list items
- Tables and badges
- Dialog forms
- Buttons and icons
- Progress spinners
- Snackbars

## Responsive UI

The app is fully responsive and designed to work on desktop and smaller screens. The dashboard uses a two-column layout that adapts to mobile, while the admin panel remains accessible with scroll and responsive controls.

## Folder Structure Overview

- `src/app/pages/login/` - Login page component and template
- `src/app/pages/dashboard/` - Dashboard page component, layout, and styles
- `src/app/pages/admin-panel/` - Admin panel page, CRUD dialogs, and styles
- `src/app/services/` - Auth and data service logic
- `src/app/guards/` - Route guard for authentication and role access
- `src/app/app.routes.ts` - Application route definitions
- `src/app/app.config.ts` - Standalone router provider configuration

## Installation

```bash
npm install
```

## Run Commands

Start the development server:

```bash
npm start
```

Build the production bundle:

```bash
npm run build
```

Run unit tests:

```bash
npm test
```

## Demo Credentials

### Admin

- username: `admin`
- password: `admin123`

### General User

- username: `user`
- password: `user123`

## Future Improvements

- Integrate a real backend API for authentication and user persistence
- Add pagination and sorting for the admin table
- Add charts and analytics widgets to the dashboard
- Improve mobile sidebar behavior and navigation state
- Add unit and integration tests for core flows
- Add a refresh token / session expiration flow
