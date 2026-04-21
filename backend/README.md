# AI Resume Screening and Placement Portal Backend

Spring Boot 3 backend for student placement workflows, resume screening, ATS scoring, candidate ranking, and recruiter job management.

## Tech Stack

- Java 21
- Spring Boot 3.x
- Spring Security + JWT
- Spring Data JPA
- PostgreSQL
- Lombok
- Apache PDFBox
- Maven

## Required Database

Create a PostgreSQL database named `placement_portal`.

Example commands:

```sql
CREATE DATABASE placement_portal;
```

Example credentials for local development:

- Username: `postgres`
- Password: `postgres`

Update these values in [application.properties](/C:/Users/2005g/Documents/Codex/2026-04-20-create-a-complete-full-stack-project/backend/src/main/resources/application.properties:1) if your local PostgreSQL setup is different.

## IntelliJ IDEA Run Instructions

1. Open the `backend` folder as a Maven project in IntelliJ IDEA.
2. Ensure IntelliJ uses Java 21.
3. Let Maven import dependencies.
4. Confirm PostgreSQL is running and the `placement_portal` database exists.
5. Run `PlacementPortalApplication`.

CLI alternative:

```bash
mvn spring-boot:run
```

## Default Sample Accounts

All sample users use password `password`.

- Student: `student@portal.com`
- Recruiter: `recruiter@portal.com`
- Admin: `admin@portal.com`

## Uploads

Uploaded resumes are stored in:

- `backend/uploads/`

The upload directory can be changed through `app.upload.dir` in `application.properties`.

## Main API Endpoints

### Authentication

- `POST /api/auth/register`
- `POST /api/auth/login`

### Student APIs

- `GET /api/student/profile`
- `PUT /api/student/profile`
- `POST /api/student/upload-resume`
- `GET /api/student/ats-score/{jobId}`
- `GET /api/student/recommendations/{jobId}`
- `GET /api/student/interview-questions/{jobId}`

### Recruiter APIs

- `POST /api/recruiter/jobs`
- `GET /api/recruiter/jobs`
- `GET /api/recruiter/job/{jobId}/applicants`
- `GET /api/recruiter/job/{jobId}/ranked`

### Public Job APIs

- `GET /api/jobs`
- `GET /api/jobs/{id}`
- `POST /api/jobs/{id}/apply`

## ATS Scoring Logic

The backend computes ATS fit using:

- 60% skill match
- 20% experience match
- 10% education match
- 10% project relevance

## Resume Parsing

Resume upload supports PDF files only. The service:

1. Stores the uploaded file locally.
2. Extracts text with Apache PDFBox.
3. Parses skills, education, projects, experience, and certifications.
4. Saves extracted values into `extracted_resume_data`.

## Seed Data

[data.sql](/C:/Users/2005g/Documents/Codex/2026-04-20-create-a-complete-full-stack-project/backend/src/main/resources/data.sql:1) provides:

- Sample student, recruiter, and admin users
- Sample recruiter profile
- Two sample jobs
- One sample application
- Parsed resume data for the seeded student
