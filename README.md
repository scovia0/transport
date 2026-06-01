# Smart Bus Ticket System (Kigali, Rwanda)

Full-stack web app: **React + Vite + Tailwind** (frontend), **Node.js + Express** (backend), **MySQL** (XAMPP) database.

## 📦 Project structure
```
SmartBus_Project/
├── database/smartbus.sql      # Import via phpMyAdmin or mysql CLI
├── backend-project/           # Express API (port 5000)
└── frontend-project/          # Vite React app (port 5173)
```

## 🚀 Quick start

### 1. Database (XAMPP)
1. Start **MySQL** in XAMPP control panel.
2. Open `http://localhost/phpmyadmin` → Import → choose `database/smartbus.sql`.
   (Or CLI: `mysql -u root < database/smartbus.sql`)

### 2. Backend
```bash
cd backend-project
npm install
npm run dev
```
API runs on `http://localhost:5000`. Edit `.env` if your MySQL user/password differ.

### 3. Frontend
```bash
cd frontend-project
npm install
npm run dev
```
Open `http://localhost:5173`.

## 🔐 Default accounts
- **Admin** → `http://localhost:5173/admin/login` · username `admin` · password `admin123`
- **Passenger** → `http://localhost:5173/login` · email `passenger@test.com` · password `pass123`

## ✨ Features
- Passenger registration & login (JWT)
- Browse, search & filter bus schedules (by origin/destination/date)
- Book a seat → digital ticket code + payment record (MTN MoMo / Airtel Money / Card / Cash)
- My Tickets page
- Admin dashboard with full CRUD: Buses, Drivers, Routes, Schedules, Bookings
- Daily / Weekly / Monthly reports for bookings & payments + custom date range + Print
- Responsive black & gold UI (mobile + desktop)
- Secure backend APIs with JWT auth & bcrypt password hashing
