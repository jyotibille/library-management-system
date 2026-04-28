# Library Management System with Security

A full-stack Library Management System built using **React.js + TypeScript + Tailwind CSS** for the frontend and **Node.js + Express.js + MongoDB** for the backend.

This project implements:

* JWT Authentication
* Role-Based Access Control (RBAC)
* Secure Protected APIs
* CRUD Operations for Books
* Borrow / Return Book Functionality
* Responsive Dashboard UI
* Search, Filter & Pagination
* Toast Notifications
* Loading Skeletons & Empty States

---

# Tech Stack

## Frontend

* React.js
* TypeScript
* Tailwind CSS
* Axios
* React Hot Toast
* Lucide React Icons

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (jsonwebtoken)
* bcryptjs
* dotenv
* cors

---

# Features

## Authentication

* User Registration
* User Login
* JWT Token Authentication
* Protected Routes
* Logout Functionality

## Role-Based Access Control

### Admin

* Add Books
* Edit Books
* Delete Books
* Borrow / Return Books

### User

* View Books
* Borrow / Return Books

---

# Book Features

* View All Books
* Add New Books
* Edit Existing Books
* Delete Books
* Borrow Books
* Return Books
* Search Books
* Filter by Status
* Pagination

---

# UI Features

* Responsive Dashboard
* Loading Skeleton UI
* Empty State UI
* Toast Notifications
* Dashboard Statistics Cards
* Role Badge
* Welcome Message

---

# Folder Structure

```bash
library-management-system/
│
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
│
└── README.md
```

---

# Backend Setup

## 1. Navigate to Backend

```bash
cd backend
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Create .env File

```env
PORT=5000
MONGO_URI=mongodb+srv://library_admin:Library%40123@cluster0.hz5idly.mongodb.net/library
JWT_SECRET=secret123
```

## 4. Start Backend Server

```bash
npm start
```

Server runs on:

```bash
http://localhost:5000
```

---

# Frontend Setup

## 1. Navigate to Frontend

```bash
cd frontend
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Start Frontend

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:3000/
```

---

# API Endpoints

## Authentication APIs

### Register User

```http
POST /auth/register
```

### Login User

```http
POST /auth/login
```

---

## Book APIs

### Get All Books

```http
GET /books
```

### Add Book (Admin Only)

```http
POST /books
```

### Update Book (Admin Only)

```http
PUT /books/:id
```

### Delete Book (Admin Only)

```http
DELETE /books/:id
```

### Borrow / Return Book

```http
PATCH /books/:id/status
```

---

# Authentication Flow

1. User logs in with username & password.
2. Backend validates credentials.
3. JWT token is generated.
4. Token is stored in localStorage.
5. Axios interceptor automatically attaches token to protected requests.
6. Backend middleware validates token.

---

# Security Features

* Password Hashing using bcryptjs
* JWT Authentication
* Protected API Routes
* Role-Based Access Control
* Token Validation Middleware

---

# Sample Admin Credentials

```txt
Username: admin
Password: 123456
```
Username: user1
Password: 123456
---

# Future Improvements

* Refresh Token Authentication
* Audit Logging
* Docker Deployment
* Unit Testing
* Advanced Analytics Dashboard

---

# Author

Jyoti Bille

---

# GitHub Submission

1. Push project to GitHub.
2. Share GitHub repository link.
3. Include README.md file.
4. Ensure node_modules folder is excluded using .gitignore.

---

# Conclusion

This project demonstrates secure authentication, role-based access control, REST API development, React frontend integration, and modern UI/UX practices using Tailwind CSS.
