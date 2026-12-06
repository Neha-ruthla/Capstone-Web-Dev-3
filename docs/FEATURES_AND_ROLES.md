# Features and User Roles – MediCare Pro

## 1. Project Overview

MediCare Pro is a web-based Hospital Management System designed to manage hospital operations through a centralized platform. It provides different modules for managing patients, doctors, departments, appointments, admissions, medical records, pharmacy, prescriptions, billing, staff, and notifications.

## 2. Main Features

### Admin Dashboard
- Centralized hospital management dashboard.
- Overview of hospital activities.
- Access to different management modules based on permissions.

### Patient Management
- Add new patient records.
- View patient details.
- Update patient information.
- Manage patient records.

### Doctor Management
- Add and manage doctor profiles.
- View doctor information.
- Update professional details.

### Department Management
- Create hospital departments.
- View department information.
- Update department details.

### Appointment Management
- Create patient appointments.
- View appointment records.
- Manage appointment status.

### Admission Management
- Maintain patient admission records.
- Manage admission details.
- Track patient admission information.

### Medical Records
- Maintain patient medical records.
- Access medical history.
- Associate records with relevant patients.

### Pharmacy Management
- Manage medicine information.
- Maintain medicine records.
- Track pharmacy-related information.

### Prescription Management
- Create prescriptions.
- Associate prescriptions with patients and doctors.
- Maintain prescribed medicine details.

### Billing Management
- Generate and manage billing records.
- Maintain payment amount and status.
- Record payment methods.

### Staff Management
- Maintain hospital staff directory.
- Manage staff information.
- Support staff login account creation.

### Doctor Schedule Management
- Maintain doctor schedules.
- Manage doctor availability.

### Notification Management
- Manage hospital notifications.
- Display notifications within the application.

### Audit Log Management
- View system activity logs.
- Maintain a record of important system activities.

### Patient Support
- Help Center for common patient queries.
- Customer Care information for patient assistance.

## 3. User Roles

### Super Admin
- Access to administrative functionalities according to backend permissions.
- Manage hospital information and system modules.
- Manage users and staff accounts.
- Monitor hospital operations.

### Admin
- Access assigned administrative modules.
- Manage hospital records according to assigned permissions.
- Handle daily hospital management activities.

### Doctor
- Access doctor-related functionalities according to assigned permissions.
- View relevant patient and appointment information.
- Manage doctor-related activities.

### Staff
- Access permitted hospital management modules.
- Perform assigned operational tasks.
- Manage relevant records according to permissions.

### Patient
- Access patient-facing portal features.
- View available patient support information.
- Use the Help Center and Customer Care sections.

## 4. Role-Based Access Control

MediCare Pro uses role-based access control to manage user permissions.

- Access to modules depends on the user's assigned role.
- Backend middleware enforces permissions.
- The frontend displays actions according to the user's permissions.
- Unauthorized operations are restricted by the backend.

## 5. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Vite | Development environment |
| Node.js | Backend runtime |
| Express.js | REST API framework |
| MongoDB | Database |
| Mongoose | Database modeling |
| JWT | Authentication |
| CSS | User interface styling |

## 6. Project Purpose

MediCare Pro is developed as an academic capstone project to demonstrate full-stack web development, database management, REST API integration, authentication, CRUD operations, and role-based access control in a Hospital Management System.

## 7. Disclaimer

This project is developed for educational and demonstration purposes. It is not a certified clinical system. Fictional patient information should be used during demonstrations.
