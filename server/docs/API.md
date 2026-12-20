# InterviewHub API Documentation

## Base URL

```
http://localhost:5000/api
```

---

# Authentication

InterviewHub uses JWT authentication.

For protected APIs, send token in headers:

```
Authorization: Bearer <token>
```

---

# 1. Authentication APIs

## Register User

### Endpoint

```
POST /auth/register
```

### Request Body

```json
{
  "name": "John Doe",
  "email": "john@gmail.com",
  "password": "123456"
}
```

---

## Login User

### Endpoint

```
POST /auth/login
```

### Request Body

```json
{
  "email": "john@gmail.com",
  "password": "123456"
}
```

---

## Get Current User

### Endpoint

```
GET /auth/me
```

### Headers

```
Authorization: Bearer <token>
```

---

## Logout User

### Endpoint

```
POST /auth/logout
```

---

# 2. Profile APIs

## Get Profile

### Endpoint

```
GET /profile
```

### Authentication

Required

---

## Update Profile

### Endpoint

```
PUT /profile
```

### Request Body Example

```json
{
  "bio": "MERN Stack Developer",
  "skills": [
    "React",
    "Node.js",
    "MongoDB"
  ]
}
```

---

# 3. Resume APIs

## Upload Resume

### Endpoint

```
POST /resume
```

### Authentication

Required

### Body Type

```
form-data
```

### Field

```
resume : PDF file
```

---

## Delete Resume

### Endpoint

```
DELETE /resume
```

---

# 4. Interview APIs

## Start Normal Interview

### Endpoint

```
POST /interviews/start
```

### Request Body

```json
{
  "category": "DSA",
  "difficulty": "Medium",
  "totalQuestions": 10
}
```

---

## Submit Interview

### Endpoint

```
POST /interviews/:sessionId/submit
```

### Request Body

```json
{
  "answers": [
    {
      "questionId": "question_id",
      "answer": "your answer",
      "timeTaken": 90
    }
  ]
}
```

---

## Get Interview History

### Endpoint

```
GET /interviews/history?page=1&limit=10
```

---

## Start Resume Interview

### Endpoint

```
POST /interviews/resume/start
```

---

# 5. Dashboard API

## Get Dashboard Statistics

### Endpoint

```
GET /dashboard/stats
```

Returns:

- Total interviews
- Completed interviews
- Average score
- Best score
- Category performance
- Progress trend

---

# 6. AI Feedback API

## Get AI Feedback

### Endpoint

```
GET /feedback/:sessionId
```

Returns:

- Overall score
- Accuracy percentage
- Performance
- Strengths
- Weaknesses
- Suggestions

---

# Error Responses

## Unauthorized Error

Status:

```
401 Unauthorized
```

Example:

```json
{
  "success": false,
  "message": "Authentication required. Please login."
}
```

---

## Validation Error

Status:

```
400 Bad Request
```

Example:

```json
{
  "success": false,
  "errors": []
}
```

---

## Server Error

Status:

```
500 Internal Server Error
```

Example:

```json
{
  "success": false,
  "message": "Internal server error"
}
```