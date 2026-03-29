# 🚀 Secure Employee Management System (EMS)

A professional, high-performance Admin Panel for managing employee records with robust security and a premium UI.

## ✨ Features

- **🔐 Secure Authentication**: JWT-based admin login with bcrypt password hashing.
- **📁 Employee CRUD**: Full Create, Read, Update, and Delete operations for employee data.
- **🛡️ Data Protection**: Server-side validation, soft-delete, and ORM-based SQLi protection.
- **📊 Admin Dashboard**: Statistics overview and system status at a glance.
- **🎨 Premium UI**: Modern Dark Theme with Glassmorphism, tailored animations, and responsive design.
- **⚡ Performance**: Built with Next.js/Vite, Express, and MongoDB for speed and scalability.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Tailwind CSS 4.0, Framer Motion, Lucide Icons, React Hot Toast.
- **Backend**: Node.js, Express.js, Mongoose.
- **Database**: MongoDB.
- **Tools**: Axios, JWT, Bcrypt, Zod.

## 🚦 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- MongoDB running locally or a connection string.

### 2. Installation
```bash
# Install root dependencies
npm install

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### 3. Environment Setup
Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ems-db
JWT_SECRET=your_super_secret_key_12345
JWT_EXPIRES_IN=1h
NODE_ENV=development
```

### 4. Seed Initial Admin
```bash
cd server
node seed.js
```
**Admin Credentials:**
- **Email:** admin@example.com
- **Password:** password123

### 5. Run Application
From the root directory:
```bash
npm run dev
```
Wait for both server (port 5000) and client (port 5173 template) to start.

## 📁 Project Structure

- `/server`: Node.js/Express API with Mongoose models.
- `/client`: React Application with premium design components.
- `/client/src/pages`: Main application views (Login, Dashboard, Employees).
- `/client/src/context`: Auth management.

---
Developed with ❤️ for the Secure EMS Task.
