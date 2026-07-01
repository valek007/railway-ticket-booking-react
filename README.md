# 🚆 Railway Ticket Booking

## 📖 Project Overview

Railway Ticket Booking is a React and TypeScript web application that simulates a modern train ticket booking system. Users can search for trains, select a journey, choose trip type, manage passengers, review booking details, complete payment, and receive a final confirmation.

The project is being developed as a structured front-end application using a scalable architecture based on React best practices.

---

## 🛠️ Tech Stack

- React
- TypeScript
- Vite
- React Router
- Context API (planned)
- Sass
- ESLint

---

## 🚀 Current Progress

The project has the initial setup and first UI implementation completed:

- ✅ React + TypeScript project created using Vite
- ✅ ESLint configured for code quality
- ✅ React Router installed and basic routing structure created
- ✅ Sass configured for styling
- ✅ Project folder architecture organized
- ✅ Home Page UI implemented:
  - Trip type selector (One Way / Round Trip)
  - Passenger counter (+ / -)
  - Departure and Arrival inputs with station dropdown
  - Departure and return date pickers
  - Navigation to Search Results page

---

## 🧱 Current Features

### Home Page
- Trip type selection (One Way / Round Trip)
- Passenger counter with increment/decrement
- Station selection for Departure and Arrival
- Date selection for trip planning
- Navigation button: **"Ticket, Please!"**

---

## 📂 Project Structure

```text
src/
│
├── assets/
├── components/
├── context/
├── data/
├── hooks/
├── pages/
│   ├── HomePage/
│   ├── SearchResultsPage/
│   ├── ReviewBookingPage/
│   ├── PaymentPage/
│   └── SuccessPage/
├── router/
├── types/
├── utils/
├── App.tsx
└── main.tsx