# 🚆 Railway Ticket Booking

## 📖 Project Overview

Railway Ticket Booking is a React + TypeScript web application that simulates a modern railway reservation system in India.

Users can search for available trains, select a railcar class, review their booking, enter passenger information, add meals and extra baggage, apply promotional codes, complete payment, and finally receive a booking confirmation with a printable railway boarding pass.

The application follows a scalable architecture based on reusable React components, Context API for global state management, SCSS for styling, and TypeScript for complete type safety.

---

# 🛠️ Tech Stack

- React
- TypeScript
- Vite
- React Router
- Context API
- Sass (SCSS)
- ESLint

---

# 📂 Project Structure

```text
src/
│
├── assets/
│
├── context/
│   └── BookingContext.tsx
│
├── data/
│   ├── foods.ts
│   ├── stations.ts
│   └── trains.ts
│
├── pages/
│
│   ├── HomePage/
│
│   ├── SearchResultsPage/
│
│   ├── ReviewBookingPage/
│   │     └── components/
│   │          ├── BillDetails
│   │          ├── BookingSummary
│   │          ├── PassengerCard
│   │          └── PromoCode
│   │
│   ├── PaymentPage/
│   │     └── components/
│   │          ├── BookingSummary
│   │          ├── PassengerSummary
│   │          ├── PaymentForm
│   │          └── PriceSummary
│   │
│   └── SuccessPage/
│         └── components/
│              ├── BookingStatus
│              ├── FareSummary
│              ├── PassengerList
│              ├── BoardingPass
│              └── TicketActions
│
├── router/
├── types/
├── utils/
│
├── App.tsx
└── main.tsx
```