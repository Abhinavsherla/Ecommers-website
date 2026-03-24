# 🛒 E-Commerce Full Stack Application

## 📌 Project Overview

This is a full-stack e-commerce web application inspired by platforms like Amazon and Flipkart. It allows users to browse products, authenticate securely, and manage their profiles. The application also includes role-based access control where administrators can manage products while regular users can only view them.

---

## 🚀 Key Features

### 🔐 Authentication & Security

* User Registration and Login using JWT Authentication
* Secure password storage using BCrypt
* Google OAuth 2.0 Single Sign-On (SSO)
* Role-Based Access Control (RBAC)

### 👥 User Roles

* **Admin**

  * Add, Update, Delete Products
* **User**

  * View Products only

### 🛒 Product Management

* View all products
* Search products by name
* Filter by category
* Pagination support
* Product details with images

### 👤 User Profile

* View profile information
* Update personal details
* Change password

---

## 🧰 Tech Stack

### Frontend

* React.js
* Axios
* React Router

### Backend

* Spring Boot
* Spring Security
* Spring Data JPA

### Database

* MySQL

### Security

* JWT (JSON Web Token)
* OAuth2 (Google SSO)

---

## 🏗️ Project Structure

```
ecommerce-project/
├── backend/
│   ├── controller/
│   ├── service/
│   ├── repository/
│   ├── entity/
│   └── config/
│
├── frontend/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── context/
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 🔧 Backend Setup

```
cd backend
mvn spring-boot:run
```

Runs on: http://localhost:8080

---

### 💻 Frontend Setup

```
cd frontend
npm install
npm start
```

Runs on: http://localhost:3000

---

## 🔐 Authentication Flow

1. User logs in using credentials or Google SSO
2. Backend validates user and generates JWT token
3. Token is stored in frontend (localStorage)
4. Token is sent in Authorization header for protected APIs

---

## 🔗 API Endpoints (Sample)

### Auth APIs

* POST `/api/auth/register`
* POST `/api/auth/login`

### Product APIs

* GET `/api/products`
* POST `/api/products` (Admin only)
* DELETE `/api/products/{id}` (Admin only)

### User APIs

* GET `/api/user/profile`
* PUT `/api/user/profile`

---

## 🧪 Testing

* APIs tested using Postman
* Role-based access verified
* Admin and User functionalities validated

---

## 🔐 Default Users

| Username | Password | Role  |
| -------- | -------- | ----- |
| admin    | password | ADMIN |
| user     | password | USER  |

---

## 📦 Future Enhancements

* Add to Cart functionality
* Payment Integration
* Order Management System
* Deployment (AWS / Docker)

---

## 👨‍💻 Author

**P Satya Raj Kumar**

---

## ⭐ Acknowledgement

This project was developed as part of a full-stack assignment to demonstrate real-world application development using modern technologies.
