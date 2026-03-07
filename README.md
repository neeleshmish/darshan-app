# darshan-app
# 🛕 DarshanEase — Temple Darshan Ticket Booking Platform

**DarshanEase** is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application designed to simplify and digitize the process of booking darshan tickets at temples across India. Devotees can explore temples, browse available darshan slots, book tickets online, and manage their reservations — all in one seamless platform.

---

## 📁 Project Structure

```
darshanease/
├── backend/                      # Express.js + MongoDB API
│   ├── config/
│   │   └── seed.js               # Database seeding script
│   ├── controllers/
│   │   ├── authController.js     # Auth (register, login, profile)
│   │   ├── templeController.js   # Temple CRUD
│   │   ├── slotController.js     # Darshan Slot CRUD
│   │   ├── bookingController.js  # Booking management
│   │   ├── donationController.js # Donation handling
│   │   └── adminController.js    # Admin dashboard & user mgmt
│   ├── middleware/
│   │   └── auth.js               # JWT protect + role-based authorize
│   ├── models/
│   │   ├── User.js               # User schema (bcrypt password)
│   │   ├── Temple.js             # Temple schema
│   │   ├── DarshanSlot.js        # Slot schema (linked to Temple)
│   │   ├── Booking.js            # Booking schema (User + Slot + Temple)
│   │   └── Donation.js           # Donation schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── templeRoutes.js
│   │   ├── slotRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── donationRoutes.js
│   │   └── adminRoutes.js
│   ├── .env                      # Environment variables
│   ├── package.json
│   └── server.js                 # Express app entry point
│
├── frontend/                     # React.js UI
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js         # Navigation bar
│   │   │   └── AdminSidebar.js   # Admin panel sidebar
│   │   ├── context/
│   │   │   └── AuthContext.js    # Global auth state (React Context)
│   │   ├── pages/
│   │   │   ├── Home.js           # Landing page
│   │   │   ├── Login.js          # Login form
│   │   │   ├── Register.js       # Registration form
│   │   │   ├── Temples.js        # Temple listing & search
│   │   │   ├── TempleDetail.js   # Temple details + slot booking
│   │   │   ├── BookingForm.js    # Pilgrim details & booking
│   │   │   ├── MyBookings.js     # User booking history
│   │   │   ├── BookingDetail.js  # Individual booking ticket
│   │   │   ├── Donations.js      # Make & view donations
│   │   │   ├── Profile.js        # User profile management
│   │   │   └── admin/
│   │   │       ├── AdminDashboard.js  # Stats & overview
│   │   │       ├── AdminTemples.js    # Manage temples
│   │   │       ├── AdminSlots.js      # Manage darshan slots
│   │   │       ├── AdminBookings.js   # View all bookings
│   │   │       └── AdminUsers.js      # Manage users
│   │   ├── utils/
│   │   │   └── api.js            # Axios instance + all API functions
│   │   ├── App.js                # Route definitions
│   │   ├── App.css               # Global styles (temple theme)
│   │   └── index.js              # React entry point
│   └── package.json
│
├── package.json                  # Root scripts
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v16+
- npm v8+
- MongoDB (local or MongoDB Atlas)

### 1. Clone & Install

```bash
# Install all dependencies
npm run install-all
```

Or manually:
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Environment

Edit `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/darshanease
JWT_SECRET=darshanease_jwt_secret_key_2024
JWT_EXPIRE=7d
NODE_ENV=development
```

For MongoDB Atlas:
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/darshanease
```

### 3. Seed the Database

```bash
cd backend && npm run seed
```

This creates:
- 6 famous temples (Tirupati, Vaishno Devi, Meenakshi, Kedarnath, Shirdi, Golden Temple)
- 30 days of darshan slots per temple
- 3 test accounts (admin, user, organizer)

### 4. Start the Application

**Backend** (Terminal 1):
```bash
cd backend && npm run dev
```

**Frontend** (Terminal 2):
```bash
cd frontend && npm start
```

Or use concurrently from root:
```bash
npm run dev
```

**Access:** http://localhost:3000

---

## 🔐 Test Credentials

| Role      | Email                        | Password |
|-----------|------------------------------|----------|
| Admin     | admin@darshanease.com        | admin123 |
| User      | user@darshanease.com         | user123  |
| Organizer | organizer@darshanease.com    | org123   |

---

## 🧩 Core Features

### For Devotees (Users)
| Feature | Description |
|---|---|
| 🛕 Temple Browsing | Search/filter temples by name, city, state |
| 📅 Slot Selection | Choose date and view all available darshan slots |
| 🎟️ Online Booking | Book with pilgrim details (name, age, ID proof) |
| 🔄 Booking Management | View, track, and cancel bookings |
| 💝 Donations | Donate to temples for various purposes |
| 👤 Profile | Update personal info and change password |

### For Admins
| Feature | Description |
|---|---|
| 📊 Dashboard | Live stats on users, temples, bookings, revenue |
| 🛕 Temple CRUD | Add, edit, and deactivate temples |
| 📅 Slot Management | Create and manage darshan slots |
| 🎟️ Booking Overview | View all bookings with filters |
| 👥 User Management | Assign roles, activate/deactivate accounts |

---

## 🔌 API Endpoints

### Auth
```
POST   /api/auth/register        Register new user
POST   /api/auth/login           Login
GET    /api/auth/me              Get current user (protected)
PUT    /api/auth/update-profile  Update name & phone (protected)
PUT    /api/auth/change-password Change password (protected)
```

### Temples
```
GET    /api/temples              Get all temples (query: search, city, state, page, limit)
GET    /api/temples/:id          Get single temple
POST   /api/temples              Create temple (ADMIN/ORGANIZER)
PUT    /api/temples/:id          Update temple (ADMIN/ORGANIZER)
DELETE /api/temples/:id          Soft-delete temple (ADMIN)
```

### Darshan Slots
```
GET    /api/slots/temple/:templeId  Get slots by temple (query: date)
GET    /api/slots/:id               Get single slot
GET    /api/slots                   Get all slots (ADMIN)
POST   /api/slots                   Create slot (ADMIN/ORGANIZER)
PUT    /api/slots/:id               Update slot (ADMIN/ORGANIZER)
DELETE /api/slots/:id               Deactivate slot (ADMIN)
```

### Bookings
```
POST   /api/bookings             Create booking (protected)
GET    /api/bookings/my-bookings Get user's bookings (protected)
GET    /api/bookings/all         Get all bookings (ADMIN)
GET    /api/bookings/:id         Get single booking (protected)
PUT    /api/bookings/:id/cancel  Cancel booking (protected)
```

### Donations
```
POST   /api/donations                  Make donation (protected)
GET    /api/donations/my-donations     User's donations (protected)
GET    /api/donations/all              All donations (ADMIN)
GET    /api/donations/temple/:id       Temple's donations
```

### Admin
```
GET    /api/admin/dashboard              Dashboard stats (ADMIN)
GET    /api/admin/users                  All users (ADMIN)
PUT    /api/admin/users/:id/role         Update role (ADMIN)
PUT    /api/admin/users/:id/toggle-status Toggle active/inactive (ADMIN)
```

---

## 🏛️ Database Schema

### Users Collection
```js
{ name, email, password (hashed), phone, role: ['USER'|'ADMIN'|'ORGANIZER'], isActive }
```

### Temples Collection
```js
{ name, location: {city, state, address}, description, deity, images[], timings, entryFee, specialPoojas[], facilities[], rating, totalBookings, isActive, createdBy }
```

### DarshanSlots Collection
```js
{ temple (ref), date, startTime, endTime, totalCapacity, bookedCount, poojaType, ticketPrice, isActive }
```

### Bookings Collection
```js
{ user (ref), temple (ref), slot (ref), numberOfPilgrims, poojaType, totalAmount, status, bookingId, pilgrims[], specialRequests, visitDate }
```

### Donations Collection
```js
{ user (ref), temple (ref), amount, purpose, message, donationId, status }
```

---

## 🔒 Security

- **JWT Authentication**: All protected routes require `Bearer <token>` header
- **Role-Based Access Control**: Middleware checks roles (USER, ADMIN, ORGANIZER)
- **Password Hashing**: bcryptjs with salt factor 12
- **Input Validation**: Mongoose schema validators on all models
- **Error Handling**: Centralized error handler in Express

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js 18, React Router v6, React Context |
| HTTP Client | Axios (with interceptors) |
| Notifications | React Toastify |
| Backend | Node.js, Express.js 4 |
| Database | MongoDB with Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Password Hashing | bcryptjs |
| Logging | Morgan |
| Styling | Custom CSS (saffron/maroon temple theme) |
| Fonts | Cinzel (headings) + Crimson Text (body) |

---

## 📦 Postman Testing

Import this base URL: `http://localhost:5000/api`

Test flow:
1. `POST /auth/login` → get token
2. Add `Authorization: Bearer <token>` header
3. `GET /temples` → browse temples
4. `GET /slots/temple/:id?date=2024-03-15` → get slots
5. `POST /bookings` → book darshan
6. `GET /bookings/my-bookings` → view bookings

---

## 🎯 Project Outcomes

By building this project, you will:
- ✅ Build a real-world full-stack MERN application
- ✅ Implement JWT-based role authentication (USER/ADMIN/ORGANIZER)
- ✅ Design a responsive UI with a unique cultural aesthetic
- ✅ Master CRUD operations across 5 MongoDB collections
- ✅ Learn modular Express architecture (controllers + routes + middleware)
- ✅ Implement booking logic with real-time seat availability
- ✅ Build an admin dashboard with analytics

---

*Built with devotion 🙏 — DarshanEase, Sacred Journeys Simplified*
