# Deployment Guide – MediCare Pro

## Overview

MediCare Pro is a full-stack Hospital Management System built using React.js, Node.js, Express.js, and MongoDB.

The application consists of two main parts:

- **Frontend:** React.js with Vite
- **Backend:** Node.js and Express.js
- **Database:** MongoDB

## Deployment Platforms

The application can be deployed using the following platforms:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |

## Backend Deployment

1. Upload the project backend to the GitHub repository.
2. Connect the repository to the backend hosting platform.
3. Configure the required environment variables.
4. Connect the backend to MongoDB Atlas.
5. Deploy the backend application.
6. Verify that the backend API is running correctly.

## Frontend Deployment

1. Connect the GitHub repository to Vercel.
2. Set the frontend root directory to `client`.
3. Configure the `VITE_API_URL` environment variable with the deployed backend API URL.
4. Build and deploy the frontend.
5. Open the deployed website and verify its functionality.

## Environment Variables

### Backend

The backend requires database connection and authentication configuration through environment variables.

### Frontend

```env
VITE_API_URL=https://YOUR-BACKEND-HOST/api
```

## Important Notes

- Keep database credentials and secret keys private.
- Never upload `.env` files to GitHub.
- Configure environment variables separately on the deployment platforms.
- Verify API connectivity after deployment.
- Use fictional patient information for demonstrations.

## Project Status

MediCare Pro is an academic capstone project developed to demonstrate full-stack web development, database integration, authentication, and hospital management operations.

Deployment configuration depends on the hosting environment and the backend API setup.
