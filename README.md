# MediCare Pro – Hospital Management System

**MediCare Pro** is a web-based Hospital Management System developed using the MERN Stack. It provides a centralized platform to manage hospital-related information, patient details, doctors, departments, and appointments.

The system is designed to simplify hospital administration, improve information management, and provide patients with convenient access to healthcare services through a dedicated Patient Portal.

## Project Overview

MediCare Pro is developed as a Web Development III Capstone Project. It combines a React-based frontend with a Node.js and Express.js backend and MongoDB database to provide an organized hospital management solution.

The application provides two main user roles:

- **Admin:** Manages hospital information, doctors, departments, patients, appointments, and other administrative activities.
- **Patient:** Accesses the Patient Portal to manage personal information and use available patient services.

## Features

### 1. Admin Dashboard
- Centralized hospital management dashboard.
- Manage hospital information through available modules.
- Add, view, update, and delete records.
- Manage departments and doctor information.
- Monitor important hospital information.

### 2. Patient Management
- Patient registration and login.
- Patient profile management.
- Maintain patient information.
- Dedicated Patient Portal.

### 3. Doctor Management
- Add and manage doctor profiles.
- Maintain doctor details and specializations.
- Organize doctor information according to departments.

### 4. Department Management
- Create and manage hospital departments.
- Organize doctors according to departments.
- Maintain department-related information.

### 5. Appointment Management
- Manage patient appointments.
- Maintain appointment details.
- Organize appointment-related information.

### 6. Patient Portal
- Dedicated portal for patients.
- Access available patient services.
- View relevant personal and appointment information.

### 7. Patient Support
- Help Center with useful information and frequently asked questions.
- Customer Care section for patient assistance and contact information.

### Additional Backend Modules

The project structure also includes backend models and route modules for admissions, medical records, medicines, prescriptions, billing, staff, doctor schedules, notifications, and audit logs. The availability of these modules depends on their implementation and integration in the application.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Styling | CSS |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Icons | Lucide React |
| API Testing | Postman |
| Version Control | Git and GitHub |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |

## Project Structure

```text
MediCare-Pro/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   │
│   │   ├── models/
│   │   │   ├── Admission.js
│   │   │   ├── Appointment.js
│   │   │   ├── AuditLog.js
│   │   │   ├── Bill.js
│   │   │   ├── Department.js
│   │   │   ├── Doctor.js
│   │   │   ├── DoctorSchedule.js
│   │   │   ├── MedicalRecord.js
│   │   │   ├── Medicine.js
│   │   │   ├── Notification.js
│   │   │   ├── Patient.js
│   │   │   ├── Prescription.js
│   │   │   ├── Staff.js
│   │   │   └── User.js
│   │   │
│   │   ├── routes/
│   │   │   ├── admissionRoutes.js
│   │   │   ├── appointmentRoutes.js
│   │   │   ├── auditLogRoutes.js
│   │   │   ├── authRoutes.js
│   │   │   ├── billRoutes.js
│   │   │   ├── departmentRoutes.js
│   │   │   ├── doctorRoutes.js
│   │   │   ├── doctorScheduleRoutes.js
│   │   │   ├── medicalRecordRoutes.js
│   │   │   ├── medicineRoutes.js
│   │   │   ├── notificationRoutes.js
│   │   │   ├── patientRoutes.js
│   │   │   ├── prescriptionRoutes.js
│   │   │   └── staffRoutes.js
│   │   │
│   │   ├── seedSuperAdmin.js
│   │   └── server.js
│   │
│   └── package.json
│
├── docs/
│   ├── API_PLAN.md
│   ├── BACKEND_BUILD_CHECKLIST.md
│   ├── CHECKPOINT_STATUS_AND_TESTING.md
│   ├── DEPLOYMENT_GUIDE.md
│   ├── FEATURES_AND_ROLES.md
│   ├── LOGIN_PORTALS.md
│   ├── MOCK_PAYMENT_DEMO.md
│   ├── MONGODB_SCHEMA_PLAN.md
│   ├── PATIENT_PORTAL_BACKEND_TODO.md
│   └── VIVA_PREPARATION.md
│
├── .gitignore
├── FRONTEND_SETUP.md
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- MongoDB Atlas account or local MongoDB
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/Neha-ruthla/Capstone-Web-Dev-3.git
```

### 2. Navigate to the Project Directory

```bash
cd Capstone-Web-Dev-3
```

### 3. Backend Setup

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the server directory and configure the required environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Replace the placeholder values with your actual configuration. Never upload your `.env` file or expose secret credentials on GitHub.

Start the backend server using the development command configured in the backend package:

```bash
npm run dev
```

### 4. Frontend Setup

Open a new terminal and navigate to the client directory:

```bash
cd client
npm install
```

Create a `.env` file inside the client directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend can be accessed through the local URL provided by Vite.

## Backend API Modules

The backend is organized into separate route modules for different hospital-related operations.

| Module | API Route |
|---|---|
| Authentication | `/api/auth` |
| Patients | `/api/patients` |
| Doctors | `/api/doctors` |
| Departments | `/api/departments` |
| Appointments | `/api/appointments` |
| Admissions | `/api/admissions` |
| Medical Records | `/api/medical-records` |
| Medicines | `/api/medicines` |
| Prescriptions | `/api/prescriptions` |
| Billing | `/api/bills` |
| Notifications | `/api/notifications` |
| Staff | `/api/staff` |
| Doctor Schedules | `/api/doctor-schedules` |
| Audit Logs | `/api/audit-logs` |

The availability of individual endpoints depends on their implementation and configuration in the backend.

## Authentication and Security

The application includes the following authentication and security mechanisms:

- JWT-based authentication.
- Protected backend routes.
- Authentication middleware.
- Role-based access management for Admin and Patient access.
- Environment variables for sensitive configuration.
- Database credentials kept outside the source code.

## Deployment

MediCare Pro is deployed using the following platforms:

### Frontend – Vercel

The React frontend is deployed on Vercel.

**Live Application:**  
https://capstone-web-dev-3-psi.vercel.app

### Backend – Render

The Node.js and Express.js backend is deployed on Render.

**Backend API:**  
https://medicare-pro-api-1qgg.onrender.com

The backend uses environment variables for database connectivity and other sensitive configuration.

### Deployment Configuration

| Component | Configuration |
|---|---|
| Frontend Platform | Vercel |
| Frontend Root Directory | `client` |
| Frontend Environment Variable | `VITE_API_URL` |
| Backend Platform | Render |
| Backend Root Directory | `server` |
| Backend Build Command | `npm install` |
| Backend Start Command | `npm start` |
| Database | MongoDB Atlas |
| Backend Database Variable | `MONGODB_URI` |

## Documentation

Additional project documentation is available in the `docs/` directory.

It includes:

- API planning.
- Backend implementation checklist.
- Project features and roles.
- Login portals.
- MongoDB schema planning.
- Deployment guide.
- Testing and checkpoint status.
- Viva preparation.

## Future Enhancements

The following features can be considered for future development:

- Advanced hospital analytics and reporting.
- Improved appointment scheduling.
- Online payment gateway integration.
- Enhanced patient communication.
- Expanded healthcare management features.
- Improved security and validation.

## Project Details

| Field | Description |
|---|---|
| Project Name | MediCare Pro |
| Project Type | Hospital Management System |
| Project Category | Web Development III Capstone |
| Architecture | MERN Stack |
| Frontend | React.js and Vite |
| Backend | Node.js and Express.js |
| Database | MongoDB |
| Repository | [Capstone-Web-Dev-3](https://github.com/Neha-ruthla/Capstone-Web-Dev-3) |

## Disclaimer

MediCare Pro is an academic capstone project developed for educational and demonstration purposes. It is not intended to replace professional hospital information systems or be used for real-world clinical decision-making.

---

**Developed with dedication using the MERN Stack.**
