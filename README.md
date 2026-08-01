# 🚀 Skill Gap Pro

**Skill Gap Pro** is an AI-powered skill assessment and career development platform designed to bridge the gap between students' existing skills and industry requirements. The platform enables students to assess their technical skills, receive personalized learning roadmaps, track their progress, and connect with recruiters based on verified competencies.

> **Goal:** Empower students with personalized learning paths and help recruiters discover skilled candidates through data-driven assessments.

---

# 📌 Features

## 👨‍🎓 Student Module
- Secure Registration & Login
- User Profile Management
- Resume Upload
- Skill Assessment Tests
- AI-Based Skill Gap Analysis
- Personalized Learning Roadmap
- Weekly Assessments
- Progress Tracking Dashboard
- Course Recommendations
- Certificate Management

---

## 💼 Recruiter Module
- Recruiter Registration & Login
- Company Profile Management
- Search Candidates
- Filter by Skills
- View Student Profiles
- View Assessment Scores
- Shortlist Candidates

---

## 👨‍💼 Admin Module
- Manage Students
- Manage Recruiters
- Manage Skill Assessments
- Manage Learning Resources
- Platform Analytics
- User Management

---

# 🧠 AI Features

- AI Resume Parsing
- Skill Extraction
- Skill Gap Analysis
- Personalized Learning Recommendations
- Candidate Skill Matching
- Smart Career Suggestions

---

# 🛠️ Tech Stack

## Frontend
- React.js
- HTML5
- CSS3
- JavaScript (ES6)
- Bootstrap

## Backend
- Spring Boot
- Spring Security
- REST APIs

## Database
- MySQL
- Spring Data JPA (Hibernate)

## Authentication
- JWT Authentication
- Clerk OAuth

## Cloud Services
- Cloudinary (Resume Storage)

## Payment Integration
- Razorpay

## Development Tools
- IntelliJ IDEA
- VS Code
- Postman
- Git
- GitHub
- Maven

---

# 🏗️ System Architecture

```
                ┌────────────────────┐
                │    React Frontend  │
                └─────────┬──────────┘
                          │
                    REST API Calls
                          │
                ┌─────────▼──────────┐
                │ Spring Boot Backend│
                └─────────┬──────────┘
                          │
      ┌───────────────────┼────────────────────┐
      │                   │                    │
      ▼                   ▼                    ▼
   MySQL Database     Cloudinary          Razorpay
                      Resume Storage       Payments
```

---

# 📂 Project Structure

```
Skill-Gap-Pro/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   └── App.jsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── model/
│   │   ├── dto/
│   │   ├── config/
│   │   ├── security/
│   │   └── SkillGapProApplication.java
│   │
│   └── pom.xml
│
├── README.md
└── .gitignore
```

---

# ⚙️ Installation

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/Skill-Gap-Pro.git
```

```bash
cd Skill-Gap-Pro
```

---

## 2️⃣ Backend Setup

```bash
cd backend
```

Configure `application.properties`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/skillgappro
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update

jwt.secret=your_jwt_secret

cloudinary.cloud-name=your_cloud_name
cloudinary.api-key=your_api_key
cloudinary.api-secret=your_api_secret

clerk.secret-key=your_clerk_secret

razorpay.key=your_key
razorpay.secret=your_secret
```

Run the backend

```bash
mvn spring-boot:run
```

---

## 3️⃣ Frontend Setup

```bash
cd frontend
```

Install dependencies

```bash
npm install
```

Run

```bash
npm run dev
```

---

# 📊 Database

The project uses **MySQL** with **Spring Data JPA (Hibernate)**.

Major entities include:

- Student
- Recruiter
- Admin
- Assessment
- Question
- Skill
- Learning Roadmap
- Resume
- Course
- Payment

---

# 🔐 Authentication

- JWT Authentication
- Clerk OAuth Login
- Role-Based Authorization
- Protected REST APIs

---

# 📈 Workflow

1. Student registers.
2. Student uploads resume.
3. AI extracts skills.
4. Student completes assessments.
5. Platform identifies skill gaps.
6. Personalized learning roadmap is generated.
7. Student tracks progress.
8. Recruiters search skilled candidates.
9. Recruiters shortlist candidates.

---

# 🌟 Future Enhancements

- AI Interview Simulator
- Coding Assessment Platform
- Live Mock Interviews
- Video Resume Upload
- Company Dashboard
- Email Notifications
- Chat System
- Internship Portal
- Job Recommendation Engine
- Analytics Dashboard
- Mobile Application

---

# 📸 Screenshots

```
screenshots/
│
├── Home.png
├── Dashboard.png
├── Assessment.png
├── SkillAnalysis.png
├── LearningRoadmap.png
├── RecruiterDashboard.png
└── Profile.png
```

---

# 📚 Learning Outcomes

This project helped in understanding:

- Full Stack Development
- Spring Boot REST APIs
- JWT Authentication
- Clerk OAuth
- MySQL Database Design
- Hibernate ORM
- React Components
- State Management
- Role-Based Access Control
- Cloudinary Integration
- Payment Gateway Integration
- Software Architecture
- API Development

---

# 🤝 Contributing

Contributions are welcome!

1. Fork this repository.

2. Create a feature branch.

```bash
git checkout -b feature-name
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push your branch.

```bash
git push origin feature-name
```

5. Open a Pull Request.

---

# 📄 License

This project is licensed under the **MIT License**.

---

# 👨‍💻 Team

Developed as a collaborative academic project by a team of developers.

---

# 👤 Author

**Suraj Prajapati**

- GitHub: https://github.com/suraj-prajapati96
- LinkedIn: https://www.linkedin.com/in/your-linkedin-profile/

---

## ⭐ Support

If you found this project helpful, consider giving it a **Star ⭐** on GitHub.