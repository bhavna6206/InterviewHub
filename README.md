# InterviewHub 🚀

A full-stack MERN application that helps candidates prepare for technical and HR interviews through AI-powered interview practice, resume-based questions, performance analysis, and feedback.

---

# Features

## Authentication

- User registration and login
- JWT authentication
- HTTP-only cookie based authentication
- Protected API routes
- Secure logout functionality


## User Profile

- View profile
- Update profile information
- Manage skills, education and experience


## Resume Management

- Upload resume PDF
- Extract resume text
- Generate resume-based interview questions


## Interview System

- Start mock interviews
- Select category:
  - DSA
  - CS
  - HR

- Select difficulty:
  - Easy
  - Medium
  - Hard

- Submit answers
- Calculate performance score
- Track interview history


## AI Feedback

After completing an interview:

- Overall score
- Accuracy percentage
- Performance analysis
- Strengths
- Weaknesses
- Suggestions for improvement


## Dashboard

Provides:

- Total interviews
- Completed interviews
- Average score
- Best performance
- Category-wise statistics

---

# Tech Stack

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Multer
- PDF Parser
- Express Validator
- Helmet
- Rate Limiting


## Frontend

- React.js
- Tailwind CSS
- Axios


---

# Project Structure

InterviewHub

│
├── server
│
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   ├── utils
│   ├── docs
│   │    └── API.md
│   │
│   └── postman
│        └── InterviewHub-API.postman_collection.json
│
└── client


---

# Backend Setup

## Install Dependencies

```bash
cd server
npm install

## Environment Variables

.env

## Run Backend

npm run dev
http://localhost:5000

## Detailed API documentation:

server/docs/API.md

## Postman Collection

server/postman/InterviewHub-API.postman_collection.json

Includes:
- Authentication APIs
- Profile APIs
- Resume APIs
- Interview APIs
- Dashboard API
- AI Feedback API

## Security Features
Implemented:
- JWT authentication
- HTTP-only cookies
- Helmet security headers
- Rate limiting
- Input validation
- Protected routes

## Available Scripts

{
  "dev": "nodemon server.js",
  "start": "node server.js"
}

## Future Improvements
- Real AI model integration
- Video interview support
- Live coding environment
- Interview scheduling
- Advanced analytics