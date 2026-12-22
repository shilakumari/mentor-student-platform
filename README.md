# 1-ON-1 Mentor Student Platform

A full-stack web application that connects students with mentors for 
personalized learning, guidance, and mentoring sessions.

Students can explore mentor profiles, book mentoring sessions, and track booking status. 
Mentors can manage incoming booking requests and accept or reject sessions.

## Features

### Student Features
- Student registration and login.
- Secure authentication using JWT.
- Student dashboard.
- Browse and search available mentors.
- View individual mentor profiles.
- Book mentoring sessions by selecting a date and time.
- Add a message when booking a session.
- View personal booking history.
- Track booking status (Pending, Accepted, Rejected).

### Mentor Features
- Mentor registration and login.
- Secure authentication using JWT.
- Mentor dashboard.
- View incoming student booking requests.
- View student names and booking details.
- Accept or reject booking requests.
- Manage mentoring sessions.

### Backend Features
- RESTful API architecture.
- JWT-based authentication and authorization.
- Role-based access control for students and mentors.
- PostgreSQL database integration.
- Automatic database table creation and updates through Hibernate.
- Booking management with persistent database storage.

## Technologies Used

### Frontend
- Next.js
- React.js
- TypeScript
- Tailwind CSS
- Lucide React

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Spring Security
- JWT Authentication
- Maven

### Database
- PostgreSQL
- Hibernate ORM

### Deployment and Tools
- Git and GitHub
- Render (PostgreSQL hosting)
- Node.js and npm

## Project Architecture

The application follows a frontend-backend architecture.

```text
MentorStudentPlatform/
│
├── frontend/
│   ├── app/
│   │   ├── login/
│   │   ├── register/
│   │   ├── student/
│   │   │   ├── dashboard/
│   │   │   ├── mentors/
│   │   │   ├── bookings/
│   │   │   └── sessions/
│   │   └── mentor/
│   │       ├── dashboard/
│   │       └── sessions/
│   │
│   ├── components/
│   ├── public/
│   └── package.json
│
└── backend/
    ├── src/
    │   └── main/
    │       ├── java/com/platform/backend/
    │       │   ├── controller/
    │       │   ├── dto/
    │       │   ├── entity/
    │       │   ├── repository/
    │       │   ├── security/
    │       │   └── service/
    │       │
    │       └── resources/
    │           └── application.properties
    │
    └── pom.xml
```

*Note: Adjust the directory structure above if your actual repository uses different folder names.*

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Install the following software:

- Node.js and npm
- Java JDK (17 or the version configured in your backend project)
- Maven
- PostgreSQL database
- Git

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd MentorStudentPlatform
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a `.env` file in the backend root directory:

```env
SPRING_DATASOURCE_URL=jdbc:postgresql://YOUR_HOST:5432/YOUR_DATABASE
SPRING_DATASOURCE_USERNAME=YOUR_USERNAME
SPRING_DATASOURCE_PASSWORD=YOUR_PASSWORD
JWT_SECRET=YOUR_SECRET_KEY
```

Configure `application.properties`:

```properties
spring.datasource.url=${SPRING_DATASOURCE_URL}
spring.datasource.username=${SPRING_DATASOURCE_USERNAME}
spring.datasource.password=${SPRING_DATASOURCE_PASSWORD}

jwt.secret=${JWT_SECRET}

spring.config.import=optional:file:./.env[.properties]

spring.jpa.hibernate.ddl-auto=update
```

**Important:** Never commit your `.env` file or expose database credentials and JWT secrets publicly.

Start the Spring Boot application:

```bash
mvn spring-boot:run
```

The backend runs at:

```text
http://localhost:8080
```

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the frontend root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

Start the Next.js development server:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:3000
```

## API Endpoints

All protected endpoints require a valid JWT token in the Authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |

### User APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users/me` | Get current user details |
| GET | `/api/users/mentors` | Get all mentors |
| GET | `/api/users/mentors/{id}` | Get mentor details |

### Booking APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/bookings` | Create a booking |
| GET | `/api/bookings/student` | Get student bookings |
| GET | `/api/bookings/mentor` | Get mentor booking requests |
| PATCH | `/api/bookings/{id}/status` | Accept or reject a booking |

### Booking Status

Bookings support three statuses:

- `PENDING` – Waiting for mentor approval.
- `ACCEPTED` – Approved by the mentor.
- `REJECTED` – Rejected by the mentor.

## Database

The application uses PostgreSQL to persist user and booking information.

Main database tables:

- `users` – Stores student and mentor account information.
- `bookings` – Stores mentoring session booking information.

Hibernate manages database schema updates through JPA entity mappings.

## Security

- JWT-based authentication.
- Password hashing through the configured Spring Security password encoder.
- Role-based access control.
- Protected API endpoints.
- Environment variables for sensitive configuration.
- Students can manage their own bookings.
- Mentors can manage only their own booking requests.

## Future Enhancements

The following features can be added in future versions:

- Student and mentor profile management.
- Mentor skills, experience, and biography.
- Mentor ratings and reviews.
- Real-time messaging.
- Video mentoring sessions.
- Email notifications for booking updates.
- Calendar integration.
- Payment gateway integration.
- Advanced mentor search and filtering.
- Session cancellation and rescheduling.


## Before deployement

	for frontend - npm.cmd run build
	for backend - .\mvnw.cmd clean package
	If both run successfully, then ready to deploye.

## Deployement

- Backend on Render(mentor-student-platform/backend)
	Create a Dockerfile.
	Go to Render and Sign in.
	  Dashboard -> Click New -> Connect to GitHub -> Select repository
	  Configure 'Environment Variables' on Render, choose .env file from local to configuration.
	  Then Deploye.
	https://mentor-student-platform-prai.onrender.com
- Frontend on Vercel(mentor-student-platform/frontend)
	Create Vercel account, click Sign Up.
	Select Continue with GitHub.
	'Create New' project.
	Give Vercel permission to access your repository.
	Choose -> Only select repositories -> select and deploy.
	Before deploye -> set 'Environment Variable' 
		NEXT_PUBLIC_API_BASE_URL : https://mentor-student-platform-prai.onrender.com
	https://mentor-student-platform-sooty.vercel.app/	


## Author

Shila Kumari

Full-Stack Developer | Creator of mentor-student-platform

Developed a full-stack mentoring platform using Next.js, Spring Boot, and PostgreSQL.
Designed to connect mentors and students through an interactive learning and mentorship experience.
Tech Stack: Next.js, TypeScript, Java, Spring Boot, PostgreSQL

**GitHub:** https://github.com/shilakumari/mentor-student-platform