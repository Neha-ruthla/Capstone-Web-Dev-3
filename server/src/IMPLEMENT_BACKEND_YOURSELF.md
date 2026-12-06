# Backend implementation — your work

Do not treat the scaffold as a completed backend. Implement and understand these pieces yourself:

1. `config/db.js`: Mongoose connection and connection error handling.
2. `models/`: User, Patient, Doctor, Department, Appointment, Schedule, Admission, Room, MedicalRecord, Prescription, Medicine, Inventory, Bill, Payment, Notification, AuditLog.
3. `middleware/auth.js`: verify JWT and attach authenticated user.
4. `middleware/authorize.js`: check role plus record ownership/department scope.
5. `controllers/`: business logic with validation and safe error responses.
6. `routes/`: REST endpoints, each protected as appropriate.
7. `utils/`: response helpers, pagination and validation helpers.
8. Add tests and test APIs with Postman.

Security requirements:
- Hash passwords with bcrypt; never store plaintext passwords.
- Never trust a role supplied by the browser.
- Check record ownership on every private patient/medical endpoint.
- Do not expose secrets or stack traces to clients.
- Use fictional demo patient data only.
