# MediCare Pro – Hospital Management System

**MediCare Pro** is a web-based Hospital Management System developed using the MERN Stack. It provides a centralized platform to manage hospital operations, patient information, doctors, appointments, admissions, medical records, pharmacy, billing, and other healthcare services.

The system is designed to simplify hospital administration, improve information management, and provide patients with convenient access to healthcare services through a dedicated Patient Portal.

## Project Overview

MediCare Pro is developed as a Web Development III Capstone Project. It combines a React-based frontend with a Node.js and Express.js backend and MongoDB database to provide an organized hospital management solution.

The application includes an administrative dashboard for managing hospital activities and a Patient Portal for accessing appointments, medical information, prescriptions, and support services.

## Features

### 1. Admin Dashboard
- Centralized hospital management dashboard.
- Manage hospital operations through different modules.
- Add, view, update, and delete records.
- Manage departments and hospital staff.
- Monitor important hospital information.

### 2. Patient Management
- Patient registration and login.
- Patient profile management.
- Maintain patient information.
- Dedicated Patient Portal.

### 3. Doctor Management
- Add and manage doctor profiles.
- Maintain doctor details and specializations.
- Manage doctor information and schedules.

### 4. Department Management
- Create and manage hospital departments.
- Organize doctors according to departments.
- Maintain department-related information.

### 5. Appointment Management
- Manage patient appointments.
- Maintain appointment details.
- Organize doctor schedules and appointment information.

### 6. Admission Management
- Maintain patient admission records.
- Manage admission-related information.
- Organize hospital admission details.

### 7. Medical Records
- Maintain patient medical records.
- Store diagnosis and treatment information.
- Access patient medical history.

### 8. Pharmacy Management
- Manage medicine records.
- Maintain medicine information and stock details.
- Organize pharmacy-related information.

### 9. Prescription Management
- Maintain patient prescriptions.
- Manage prescription information.
- Allow patients to access their prescriptions.

### 10. Billing Management
- Maintain patient billing records.
- Manage invoice and payment information.
- Organize billing-related details.

### 11. Staff Management
- Maintain hospital staff information.
- Manage staff records and details.

### 12. Notification Management
- Admin can create and manage notifications.
- Patients can view notifications sent by the administration.
- Provides communication between hospital administration and patients.

### 13. Patient Support
- Help Center with useful information and frequently asked questions.
- Customer Care section for patient assistance and contact information.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Styling | CSS |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Icons | Lucide React |
| Version Control | Git and GitHub |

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

- Node.js
- npm
- MongoDB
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

a `.env` file inside the server directory and configure the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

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

Configure the backend API URL in the frontend environment file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend can be accessed through the local URL provided by Vite.

## Backend API Modules

The backend is organized into separate route modules for managing different hospital operations.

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

## Authentication and Security

- JWT-based authentication.
- Protected backend routes.
- Authentication middleware.
- Role-based access management.
- Environment variables for sensitive configuration.
- Database credentials are kept outside the source code.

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

- Advanced hospital analytics and reporting.
- Improved appointment scheduling.
- Online payment gateway integration.
- Enhanced patient communication.
- Additional healthcare management features.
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
