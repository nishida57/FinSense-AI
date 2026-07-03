# FinSense AI

Smart Expense Tracker & Autonomous Financial Assistant built with React, TypeScript, Express, MongoDB, JWT auth, and mock AI services.

## Features

- JWT register/login/profile flow with bcrypt password hashing.
- Protected React routes with a responsive sidebar, topbar, global search command palette, notification bell, avatar menu, quick-add button, and dark mode.
- Dashboard, transactions table, transaction detail drawer, add expense, receipt scanner, cash entry, analytics, budgets, savings goals, financial health, AI assistant, insights, predictions, scam detection, reports, notifications, profile, settings, and 404 page.
- MongoDB/Mongoose models for users, transactions, budgets, goals, notifications, AI insights, and scam alerts.
- Mock AI logic for categorization, financial health score, scam risk scoring, insights, and spending predictions.
- Realistic Indian demo merchants such as PhonePe, Google Pay, Swiggy, Zomato, Amazon, Netflix, Rent, Electricity Bill, Petrol, Groceries, College Fees, and Mobile Recharge.

## Tech Stack

Frontend: React, TypeScript, Vite, Tailwind CSS, shadcn-style local components, Lucide React, Recharts, React Router DOM, Axios.

Backend: Node.js, Express, TypeScript, MongoDB, Mongoose, JWT, bcrypt, CORS.

## Folder Structure

```text
FinSense-AI/
  client/
    src/
      assets/
      components/
      pages/
      data/
      hooks/
      services/
      routes/
      types/
      utils/
      App.tsx
      main.tsx
  server/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      services/
      utils/
      app.ts
      server.ts
```

## Setup

1. Install and start MongoDB locally.
2. Create environment files:
   - Copy `server/.env.example` to `server/.env`
   - Copy `client/.env.example` to `client/.env`
3. Start the backend:

```bash
cd server
npm install
npm run dev
```

4. Start the frontend:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

## Environment Variables

Backend:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/finsense_ai
JWT_SECRET=your_jwt_secret_here
CLIENT_URL=http://localhost:5173
```

Frontend:

```env
VITE_API_URL=http://localhost:5000/api
```

## API Endpoints

Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`

Transactions: `GET /api/transactions`, `GET /api/transactions/:id`, `POST /api/transactions`, `PUT /api/transactions/:id`, `DELETE /api/transactions/:id`

Budgets: `GET /api/budgets`, `POST /api/budgets`, `PUT /api/budgets/:id`, `DELETE /api/budgets/:id`

Goals: `GET /api/goals`, `POST /api/goals`, `PUT /api/goals/:id`, `DELETE /api/goals/:id`

Analytics: `GET /api/analytics/summary`, `GET /api/analytics/category`, `GET /api/analytics/monthly`, `GET /api/analytics/merchants`

AI: `POST /api/ai/chat`, `GET /api/ai/insights`, `GET /api/ai/predictions`, `POST /api/ai/categorize`

Scam Detection: `GET /api/scam/alerts`, `POST /api/scam/analyze`, `GET /api/scam/stats`

Reports: `GET /api/reports/monthly`, `GET /api/reports/export`

Notifications: `GET /api/notifications`, `PUT /api/notifications/:id/read`

Profile: `GET /api/profile`, `PUT /api/profile`

## Future Improvements

- Add Gemini/OpenAI adapters behind `server/src/services/aiService.ts`.
- Add real OCR for receipt scanning.
- Add CSV/PDF report export.
- Add unit and integration tests.
- Add rate limiting, refresh tokens, and audit logging.
- Add sandbox banking/payment connectors only after explicit approval.

