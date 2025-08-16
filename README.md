# MERN Authentication System

A complete authentication system built with the **MERN stack (MongoDB, Express.js, React, Node.js)**.  
This project includes **user registration, login, email verification (OTP-based), and password reset via email and OTP**.

---

## 🚀 Features

- ✅ User Signup with Email Verification (OTP-based)  
- ✅ User Login with JWT Authentication  
- ✅ Email Verification via OTP  
- ✅ Password Reset using OTP + Email  
- ✅ Secure Token-based Authentication with cookies  
- ✅ MongoDB (Mongoose) for user data storage  
- ✅ Express.js backend API  
- ✅ React.js frontend (with Tailwind CSS optional)  
- ✅ Nodemailer for email services  

---

## 🛠 Tech Stack

**Frontend:** React.js, Axios, Tailwind CSS  
**Backend:** Node.js, Express.js  
**Database:** MongoDB (Mongoose ORM)  
**Authentication:** JWT, bcrypt.js  
**Email Service:** Nodemailer  

---

## 📦 Getting Started

### ✅ Prerequisites
Make sure you have installed:
- [Node.js](https://nodejs.org/) (latest stable version)  
- [MongoDB](https://www.mongodb.com/) (local or Atlas cloud)  
- [Git](https://git-scm.com/)  

---

### ⚙️ Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/mern-auth-system.git
   cd mern-auth-system
   ```

2. **Install Dependencies**

   **Server**
   ```bash
   cd server
   npm install
   ```

   **Client**
   ```bash
   cd ../client
   npm install
   ```

3. **Setup Environment Variables**

   Create a `.env` file inside the **server** folder:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   SENDER_EMAIL=your_email@example.com
   EMAIL_PASS=your_email_password
   NODE_ENV=development
   ```

4. **Run Development Servers**

   **Server**
   ```bash
   cd server
   npm run dev
   ```

   **Client**
   ```bash
   cd client
   npm run dev
   ```

---

## 🔗 API Endpoints

### Authentication Routes
```
POST   /api/auth/register         → Register new user
POST   /api/auth/login            → Login with email & password
POST   /api/auth/logout           → Logout
POST   /api/auth/send-verify-otp  → Request email verify OTP
POST   /api/auth/verify-account   → Verify email with OTP
GET    /api/auth/is-auth          → Check authentication status
POST   /api/auth/send-reset-otp   → Request password reset OTP
POST   /api/auth/reset-password   → Reset password using OTP
GET    /api/user/data             → Fetch logged-in user data
```

---

## 📂 Folder Structure

```
mern-auth-system/
│── server/               # Backend (Node.js, Express.js)
│   ├── config/           # DB + email configs
│   ├── controllers/      # Controller logic
│   ├── models/           # Mongoose models
│   ├── routes/           # Express routes
│   ├── middleware/       # Middleware (auth, etc.)
│   └── server.js         # Entry point
│
│── client/               # Frontend (React.js)
│   ├── src/
│   │   ├── assets/       # Static assets
│   │   ├── components/   # Reusable UI components
│   │   ├── context/      # Context API (auth, app state)
│   │   ├── pages/        # React pages
│   │   ├── App.jsx       # App root
│   │   ├── main.jsx      # Entry file
│   │   └── index.css     # Global styles
```

---

## 🤝 Contributing

Contributions are welcome!  
Feel free to **open an issue** or **submit a pull request**.

---

## 📜 License

This project is licensed under the **MIT License**.
