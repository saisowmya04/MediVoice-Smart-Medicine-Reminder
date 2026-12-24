# 💊 MediVoice – Smart Medicine Reminder Web Application

## 📌 Project Overview

**MediVoice** is a smart medicine reminder web application developed to help users manage their medication schedules and avoid missing their prescribed medicines.

The application allows users to register and log in, add medicines with dosage and scheduled timings, receive automated voice reminders and browser notifications, and track their medication history.

The main objective of this project is to make medicine management easier, more organized, and convenient through a user-friendly interface.

## 🎯 Objectives

- Help users remember their daily medication schedules.
- Reduce the chances of missing prescribed medicines.
- Provide automated voice-based medicine reminders.
- Send browser notifications at scheduled times.
- Maintain a history of taken, missed, and snoozed medicines.
- Provide a simple and user-friendly medicine management system.

## ✨ Features

### 1. User Authentication
- User Registration.
- User Login and Logout.
- Email-based user identification.
- Individual medicine data based on the logged-in user.

### 2. Dashboard
- Displays an overview of medicine details.
- Shows total medicines and active medicines.
- Displays daily medication statistics.
- Provides easy navigation between application modules.

### 3. Medicine Management
- Add new medicines.
- Enter medicine name and dosage.
- Set scheduled medicine timings.
- Select frequency (Daily/Weekly).
- Add medicine instructions.
- Enable or disable medicine reminders.
- Update and delete medicine records.

### 4. Voice-Based Medicine Reminder
- Automatically checks scheduled medicine timings.
- Announces medicine name and dosage using voice alerts.
- Provides medicine instructions through speech.
- Uses the browser's Speech Synthesis API.

### 5. Browser Notifications
- Requests browser notification permission.
- Displays notifications when medicine time arrives.
- Shows medicine name and dosage in the notification.

### 6. Reminder Actions
- Mark medicine as Taken.
- Snooze reminders for 5 minutes.
- Mark medicine as Missed.
- Stop voice reminders when required.

### 7. Medicine History
- Maintains medicine-taking history.
- Stores medicine name, dosage, date, and scheduled time.
- Tracks medication status:
  - Taken
  - Missed
  - Snoozed
  - Pending

### 8. User-Friendly Interface
- Dashboard-based navigation.
- Separate pages for medicines, history, and reminders.
- Responsive styling using CSS.
- Icons using Lucide React.

## 🛠️ Technology Stack

### Frontend
- **React.js** – Building reusable UI components.
- **JavaScript (ES6+)** – Application logic and functionality.
- **HTML5** – Web page structure.
- **CSS3** – Styling and layout.
- **React Router DOM** – Navigation between application pages.
- **Lucide React** – Icons.
- **Axios** – HTTP requests to the backend.

### Backend / Database
- **JSON Server** – Mock REST API backend.
- **JSON** – Storing user, medicine, and history information.
- **Local Storage** – Maintaining logged-in user information and reminder tracking.

### Browser APIs
- **Speech Synthesis API** – Voice-based medicine reminders.
- **Browser Notification API** – Desktop/browser notifications.

### Development Tools
- Visual Studio Code
- Node.js
- npm
- Vite
- Git
- GitHub

## 🏗️ Project Architecture

The application follows a component-based React architecture.

```text
MediVoice/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │   ├── calcium.jpeg
│   │   ├── paracetmol.jpeg
│   │   └── vitamin_c.jpeg
│   │
│   ├── Components/
│   │   ├── AddMedicine.jsx
│   │   ├── Dashboard.jsx
│   │   ├── History.jsx
│   │   ├── Login.jsx
│   │   ├── MedicineCard.jsx
│   │   ├── MedicineList.jsx
│   │   ├── Navbar.jsx
│   │   ├── Register.jsx
│   │   └── Reminder.jsx
│   │
│   ├── Services/
│   │   ├── authService.js
│   │   └── medicineService.js
│   │
│   ├── Utils/
│   │   ├── notification.js
│   │   ├── reminderScheduler.js
│   │   └── voiceReminder.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
│
└── server/
    └── medicines.json
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/MediVoice.git
```

### Step 2: Navigate to the Project Directory

```bash
cd MediVoice
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start JSON Server

Open a separate terminal and navigate to the server folder.

```bash
cd server
```

Start JSON Server:

```bash
npx json-server --watch medicines.json --port 3000
```

The backend API will run at:

```text
http://localhost:3000
```

### Step 5: Start the React Application

Open another terminal in the MediVoice frontend directory.

```bash
npm run dev
```

The frontend application will run at the Vite development URL, usually:

```text
http://localhost:5173
```

Open the URL in your browser to access MediVoice.

**Note:** Ensure that the API URL in the service files matches your JSON Server configuration. Keep the frontend and backend running simultaneously.

## 🔄 Application Workflow

1. The user opens the MediVoice application.
2. The user registers with their details.
3. The user logs in using their registered credentials.
4. The dashboard displays medicine-related information.
5. The user adds medicines with dosage, frequency, instructions, and scheduled time.
6. Medicine information is stored in the JSON Server database.
7. The reminder scheduler continuously checks the scheduled medicine timings.
8. When the scheduled time arrives, the application triggers a voice reminder and browser notification.
9. The user can mark the medicine as Taken, Snoozed, or Missed.
10. The application stores the reminder status in medicine history.

## 🔗 API Endpoints

The application uses JSON Server REST APIs.

| Method | Endpoint | Description |
|---|---|---|
| GET | /users | Retrieve users |
| POST | /users | Register a user |
| GET | /medicines | Retrieve medicines |
| POST | /medicines | Add a medicine |
| PATCH | /medicines/:id | Update medicine |
| DELETE | /medicines/:id | Delete medicine |
| GET | /history | Retrieve medicine history |
| POST | /history | Save medicine history |
| PATCH | /history/:id | Update medicine history |

## 📚 Key Concepts Implemented

- React Functional Components.
- React Hooks (useState, useEffect, useCallback).
- Component-Based Architecture.
- React Router.
- REST API Integration.
- Axios HTTP Requests.
- CRUD Operations.
- JSON Server Database.
- Browser Local Storage.
- JavaScript Date and Time Handling.
- Speech Synthesis API.
- Browser Notification API.
- Asynchronous Programming using async/await.

## 🚀 Future Enhancements

- Integrate a secure authentication system.
- Replace JSON Server with MySQL or MongoDB.
- Add email and SMS medicine reminders.
- Implement recurring and customizable reminder schedules.
- Add medicine image uploads.
- Develop a mobile-friendly application.
- Add caregiver and family member notifications.
- Generate weekly and monthly medication reports.

## 🎓 Learning Outcomes

Through this project, I gained practical experience in:

- Developing a React-based web application.
- Creating reusable React components.
- Integrating frontend applications with REST APIs.
- Performing CRUD operations.
- Managing application state using React Hooks.
- Working with JSON Server.
- Implementing voice-based reminders using browser APIs.
- Handling real-time date and time-based reminder logic.
- Organizing a project using a structured folder architecture.

## 👩‍💻 Developer

**Developed as a Java/Frontend Full Stack learning project.**

**Project Name:** MediVoice – Smart Medicine Reminder

**Primary Technologies:** React.js, JavaScript, CSS, Axios, JSON Server.


## 👩‍💻 Author

**Mangamuri Sai Sowmya**


