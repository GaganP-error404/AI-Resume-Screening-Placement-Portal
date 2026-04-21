INSERT INTO users (full_name, email, password, role) VALUES
('Aarav Sharma', 'student@portal.com', '$2a$10$7EqJtq98hPqEX7fNZaFWoOHiY6M7E9/QAdzTZziEtGlUZEM6ZjmxK', 'STUDENT'),
('Nisha Recruiter', 'recruiter@portal.com', '$2a$10$7EqJtq98hPqEX7fNZaFWoOHiY6M7E9/QAdzTZziEtGlUZEM6ZjmxK', 'RECRUITER'),
('Admin User', 'admin@portal.com', '$2a$10$7EqJtq98hPqEX7fNZaFWoOHiY6M7E9/QAdzTZziEtGlUZEM6ZjmxK', 'ADMIN');

INSERT INTO student_profiles (user_id, college, branch, year, cgpa, resume_url, ats_score)
SELECT id, 'National Institute of Technology', 'Computer Science', 4, 8.7, NULL, 82.5
FROM users WHERE email = 'student@portal.com';

INSERT INTO recruiter_profiles (user_id, company_name, company_description, website)
SELECT id, 'TalentForge Labs', 'Product engineering company focused on campus hiring and AI-led recruitment workflows.', 'https://talentforge.example.com'
FROM users WHERE email = 'recruiter@portal.com';

INSERT INTO jobs (recruiter_id, title, description, required_skills, min_experience, location, salary)
SELECT rp.id,
       'Java Full Stack Developer',
       'Build secure APIs, responsive frontends, and data-driven workflows for placement operations.',
       'Java, Spring Boot, PostgreSQL, React, REST API, Git',
       0,
       'Bengaluru',
       850000.00
FROM recruiter_profiles rp
JOIN users u ON rp.user_id = u.id
WHERE u.email = 'recruiter@portal.com';

INSERT INTO jobs (recruiter_id, title, description, required_skills, min_experience, location, salary)
SELECT rp.id,
       'Data Platform Intern',
       'Support data ingestion, SQL optimization, dashboard insights, and analytics tooling for recruiter teams.',
       'Python, SQL, PostgreSQL, Data Analysis, Dashboarding',
       0,
       'Hyderabad',
       450000.00
FROM recruiter_profiles rp
JOIN users u ON rp.user_id = u.id
WHERE u.email = 'recruiter@portal.com';

INSERT INTO applications (student_id, job_id, status, matching_score)
SELECT sp.id, j.id, 'SHORTLISTED', 81.4
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
JOIN jobs j ON j.title = 'Java Full Stack Developer'
WHERE u.email = 'student@portal.com';

INSERT INTO extracted_resume_data (student_id, skills, education, projects, experience, certifications)
SELECT sp.id,
       'Java, Spring Boot, PostgreSQL, React, HTML, CSS, JavaScript, REST API',
       'B.Tech in Computer Science from National Institute of Technology with CGPA 8.7',
       'Placement analytics dashboard, smart resume screener, RESTful CRUD portal',
       '1 year internship experience building Java APIs and frontend dashboards',
       'AWS Cloud Practitioner'
FROM student_profiles sp
JOIN users u ON sp.user_id = u.id
WHERE u.email = 'student@portal.com';
