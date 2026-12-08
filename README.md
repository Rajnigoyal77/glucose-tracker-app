# Sweety – Blood Glucose Tracker

Sweety follows a StitchAura-style frontend/backend separation:

**React TSX → Axios → Express routes → controllers → PostgreSQL models → PostgreSQL**

## Stack
- Frontend: React, Vite, TypeScript (`.tsx`), Axios, React Router, CSS
- Backend: Node.js, Express (`.js` only), PostgreSQL (`pg`), bcrypt, JWT
- Database: PostgreSQL — no MongoDB or Mongoose

## Folder structure
```text
sweety/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── StatCard.tsx
│   │   │   ├── ReadingForm.tsx
│   │   │   └── ReadingTable.tsx
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Login.tsx
│   │   │   └── Register.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── context/
│   │   │   └── AuthContext.tsx
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
└── server/
    ├── config/db.js
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── scripts/seed.js
    ├── tests/validation.test.js
    ├── .env.example
    ├── package.json
    └── server.js
```

## 1. Create PostgreSQL database
Open pgAdmin or psql and run:
```sql
CREATE DATABASE sweety_db;
```
The backend automatically creates the required tables on startup.

## 2. Backend setup
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and update your PostgreSQL password:
```env
PORT=5000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/sweety_db
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```
Run:
```bash
npm run dev
```

## 3. Add demo account and readings
Open another terminal:
```bash
cd server
npm run seed
```
Demo login:
- Email: `demo@sweety.test`
- Password: `Demo@123`

## 4. Frontend setup
Open another terminal:
```bash
cd client
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## 5. Run backend tests
```bash
cd server
npm test
```

## API endpoints
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| GET | `/api/readings` | Get own readings |
| POST | `/api/readings` | Add reading |
| PUT | `/api/readings/:id` | Edit reading |
| DELETE | `/api/readings/:id` | Delete reading |
| GET | `/api/reports?date=YYYY-MM-DD` | Get all three reports |

All reading/report routes require `Authorization: Bearer <token>`.

## Assignment validations
- Value is a whole number between 40 and 600 mg/dl.
- Date cannot be in the future.
- Only one reading per slot per day per user.
- Maximum four readings per day per user.
- Passwords are hashed with bcrypt.
- SQL uses parameterized queries.
- User ID from the verified JWT scopes reading and report queries.

## Notes / assumptions
- Reading date is stored using PostgreSQL `DATE`.
- Previous-month report means the complete previous calendar month.
- Daily report includes the individual readings and time slots.
- This app records readings; it does not provide medical diagnosis or treatment advice.

## Improvements with more time
- Add API integration tests using a separate test database.
- Add pagination and a monthly chart.
- Add rate limiting, password reset and refresh-token rotation.
