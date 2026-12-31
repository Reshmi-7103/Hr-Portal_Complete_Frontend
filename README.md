# HR Portal – Human Resource Management System

A full-stack HR Management System built to simplify recruitment, employee management, attendance, and leave management through a centralized platform.

The application provides role-based access to Super Admins, HR Managers, Employees, and Candidates.

## Architecture

```mermaid
flowchart TD
    A[Super Admin] --> F[React Frontend]
    B[HR Manager] --> F
    C[Employee] --> F
    D[Candidate] --> F

    F <-->|REST APIs / JWT| G[Spring Boot Backend]
    G <--> H[(PostgreSQL Database)]
```

## Tech Stack

| Frontend | Backend | Database |
|---|---|---|
| React.js | Java 21 | PostgreSQL |
| JavaScript | Spring Boot | Hibernate / JPA |
| HTML5 & CSS3 | Spring Security | |
| Axios | REST APIs | |
| React Router | JWT Authentication | |
| Vite | Java Mail Sender | |

## Key Features

### Role-Based Authentication
- Separate login for Super Admin, HR, Employee, and Candidate.
- JWT-based authentication and protected routes.
- HR registration approval workflow.
- Employee activation with OTP verification.

### HR Management
- Employee management and profile handling.
- HR registration approval and rejection.
- Employee records and dashboard.

### Recruitment & Applicant Tracking
- Create and manage job openings.
- Candidate registration and job applications.
- Resume upload, download, and deletion.
- Track application status: Applied, Shortlisted, Interview, Selected, and Rejected.

### Attendance Management
- GPS-based attendance with office geofencing.
- Configurable office location and allowed radius.
- HR attendance monitoring.

### Leave Management
- Casual, Sick, and Earned leave.
- Apply for and track leave requests.
- HR approval and rejection.
- Leave balance and history.

### Notifications
- Email-based OTP verification.
- Application and account-related notifications.

## Project Structure

```text
hrportal-frontend/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

The Spring Boot backend is maintained in a separate repository.

## Run Locally

**1. Clone the repository**

```bash
git clone https://github.com/Reshmi-7103/Hr-Portal_Complete_Frontend.git
```

**2. Navigate to the project folder**

```bash
cd Hr-Portal_Complete_Frontend/hrportal-frontend
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend API: `http://localhost:8080/api`

Make sure the Spring Boot backend and PostgreSQL database are configured and running.

## Project Highlights

- Full-stack application with React and Spring Boot.
- Role-based access control.
- REST API integration.
- JWT authentication.
- PostgreSQL database integration.
- Responsive user interface.
- Modular frontend and backend architecture.

## Author

**Reshmi Chaurasiya**

BE – Information Technology | 2026 Passout

GitHub: [Reshmi-7103](https://github.com/Reshmi-7103)

---

*Developed as a full-stack Human Resource Management System project.*