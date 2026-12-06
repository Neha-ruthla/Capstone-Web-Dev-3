# MongoDB Schema – MediCare Pro

## 1. Database Overview

MediCare Pro uses MongoDB as its database and Mongoose for data modeling. The database stores hospital-related information, including patients, doctors, departments, appointments, admissions, medical records, medicines, prescriptions, billing, staff, schedules, notifications, and audit logs.

## 2. Database Collections

### 1. Users
Stores login and authentication information.

- User ID
- Name
- Email
- Password
- Role
- Account status

### 2. Patients
Stores patient personal and contact information.

- Patient ID
- Name
- Age
- Gender
- Contact details
- Address
- Medical information

### 3. Doctors
Stores doctor profiles and professional information.

- Doctor ID
- Name
- Email
- Phone
- Specialization
- Department
- Availability

### 4. Departments
Stores hospital department information.

- Department ID
- Department name
- Description
- Assigned doctors

### 5. Appointments
Stores patient appointment information.

- Appointment ID
- Patient reference
- Doctor reference
- Department reference
- Appointment date
- Appointment time
- Appointment status

### 6. Admissions
Stores patient admission details.

- Admission ID
- Patient reference
- Room information
- Admission date
- Discharge date
- Admission status

### 7. Medical Records
Stores patient medical history and treatment-related information.

- Record ID
- Patient reference
- Doctor reference
- Diagnosis
- Treatment details
- Record date

### 8. Medicines
Stores pharmacy and medicine information.

- Medicine ID
- Medicine name
- Category
- Price
- Stock information
- Expiry date

### 9. Prescriptions
Stores prescription information.

- Prescription ID
- Patient reference
- Doctor reference
- Medicine details
- Dosage
- Frequency
- Duration

### 10. Bills
Stores patient billing and payment information.

- Bill ID
- Patient reference
- Amount
- Payment method
- Payment status
- Bill date

### 11. Staff
Stores hospital staff directory information.

- Staff ID
- Name
- Email
- Phone
- Department
- Designation

### 12. Doctor Schedules
Stores doctor availability and scheduling information.

- Schedule ID
- Doctor reference
- Available days
- Start time
- End time

### 13. Notifications
Stores notifications generated within the system.

- Notification ID
- Title
- Message
- Recipient information
- Created date
- Read status

### 14. Audit Logs
Stores records of important system activities.

- Log ID
- User reference
- Action
- Description
- Timestamp

## 3. Relationships Between Collections

MongoDB uses document references to associate related records.

- Patients can have multiple appointments.
- Doctors can have multiple appointments.
- Departments can be associated with multiple doctors.
- Patients can have multiple admissions.
- Patients can have multiple medical records.
- Prescriptions can reference patients and doctors.
- Bills can reference patients.
- Doctor schedules are associated with doctors.
- Audit logs can reference the users who performed actions.

## 4. Data Integrity

- MongoDB ObjectId references are used to connect related documents.
- Mongoose schemas define document structures.
- Required fields and validation rules help maintain data consistency.
- Reference fields connect records across collections.

## 5. Database Purpose

The MongoDB database provides centralized storage for hospital information and supports the CRUD operations performed through the MediCare Pro application.

## 6. Security

- Database credentials are stored in environment variables.
- Passwords are handled through the authentication system.
- Access permissions are enforced by backend middleware.
- Sensitive environment configuration is excluded from GitHub.
