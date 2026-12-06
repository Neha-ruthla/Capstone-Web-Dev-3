# MediCare Pro – Hospital Management System

## Project Overview

MediCare Pro is a web-based Hospital Management System designed to simplify and manage daily hospital operations through a centralized platform. It provides separate functionalities for administrators and hospital staff to manage patients, doctors, departments, appointments, admissions, medical records, pharmacy, prescriptions, billing, and other essential hospital activities.

The system is developed using the MERN technology stack, with a React-based frontend and an Express.js and MongoDB-powered backend.

## Features

### Admin Dashboard
- Centralized dashboard for hospital management.
- Overview of hospital activities and records.
- Role-based access to different modules.

### Patient Management
- Add, view, update, and manage patient records.
- Maintain patient information in one place.

### Doctor Management
- Manage doctor profiles and professional details.
- View and update doctor information.

### Department Management
- Create and manage hospital departments.
- Maintain department-related information.

### Appointment Management
- Manage patient appointments.
- View and update appointment details.

### Admission Management
- Maintain patient admission records.
- Manage admission-related information.

### Medical Records
- Maintain patient medical history and records.
- Access medical information through the system.

### Pharmacy Management
- Manage medicine records and inventory information.
- Maintain medicine-related details.

### Prescription Management
- Create and manage prescriptions.
- Associate prescriptions with patients and doctors.

### Billing Management
- Maintain patient bills and payment records.
- Track payment amounts, methods, and statuses.

### Staff Management
- Maintain hospital staff directory records.
- Support staff login account creation through the authentication system.

### Doctor Schedule Management
- Manage doctor availability and schedules.

### Notification Management
- Manage and display hospital notifications.

### Audit Log Management
- View system activity records for monitoring and tracking operations.

### Patient Support
- Help Center and Customer Care sections for patient assistance.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development environment |
| CSS | Styling and responsive interface |
| Node.js | Backend runtime |
| Express.js | Backend framework and REST APIs |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| Lucide React | Icons |
| Git & GitHub | Version control |

## Project Structure

```text
MediCare-Pro/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── styles.css
│   │   └── ...
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── server.js
│   │   ├── ...
│   ├── package.json
│   └── ...
│
├── docs/
│
├── .gitignore
├── FRONTEND_SETUP.md
└── README.md
```

## Installation and Setup

### Clone the Repository

```bash
git clone https://github.com/Neha-ruthla/Capstone-Web-Dev-3.git
cd Capstone-Web-Dev-3
```

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory with the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Configure the frontend API URL in the `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

## API Integration

The frontend communicates with the Express.js backend through REST APIs.

The system includes API integration for:

- Authentication
- Patients
- Doctors
- Departments
- Appointments
- Admissions
- Medical Records
- Medicines
- Prescriptions
- Bills
- Staff
- Doctor Schedules
- Notifications
- Audit Logs

## Security and Access Control

- Authentication is handled through the backend.
- Role-based permissions control access to system modules.
- Backend middleware enforces access permissions.
- Environment variables are used for sensitive configuration.
- Database credentials and secret keys are excluded from the repository.

## Future Enhancements

- Online payment gateway integration.
- Advanced analytics and reporting.
- Email and SMS notifications.
- Improved appointment scheduling.
- Enhanced patient communication features.
- Additional security and access-control improvements.

## Project Purpose

MediCare Pro is developed as an academic capstone project to demonstrate practical implementation of full-stack web development, database management, REST API integration, authentication, and CRUD operations in a Hospital Management System.

## Disclaimer

This project is developed for educational and demonstration purposes. It is not a certified clinical system. Only fictional patient information should be used for demonstrations.
