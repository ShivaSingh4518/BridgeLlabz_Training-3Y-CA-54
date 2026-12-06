# Student Result Management System

A beginner-friendly React application for managing student results with JSON Server as a mock REST API.

## Features

- Add a student
- Manually load and view students
- Edit student information
- Delete a student
- View complete student details
- Form validation for required fields and marks (0–100)
- React `useState` for state management
- Fetch API for GET, POST, PUT and DELETE
- No `useEffect`

## Requirements

- Node.js and npm
- VS Code (recommended)

## Setup

Open a terminal in this project folder and install dependencies:

```bash
npm install
```

## Run the project

You need two terminals.

**Terminal 1 — JSON Server:**

```bash
npm run server
```

API endpoint: http://localhost:3001/students

**Terminal 2 — React app:**

```bash
npm start
```

Open http://localhost:3000 in your browser.

## Important

The app does not automatically reload the student list after adding, editing or deleting. Click **Load Students** to fetch the latest records, as required by the project instructions.

Student data is stored in `db.json`. This is a local practice project, not a production database.
