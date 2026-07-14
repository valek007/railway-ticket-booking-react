# 🚆 Railway Ticket Booking

## 📖 Project Overview

Railway Ticket Booking is a React + TypeScript web application that simulates a modern railway reservation system in India.

Users can search for available trains, select a railcar class, review their booking, enter passenger information, add meals and extra baggage, apply promotional codes, complete payment, and finally receive a booking confirmation.

The application follows a scalable architecture based on reusable React components, Context API for global state management, SCSS for styling, and TypeScript for complete type safety.

---

## 🛠️ Tech Stack

- React
- TypeScript
- Vite
- React Router
- Context API
- Sass (SCSS)
- ESLint

---

# 🚀 Current Progress

## ✅ Project Setup

- React + TypeScript project created with Vite
- ESLint configured
- React Router implemented
- Sass configured
- Scalable folder architecture

---

## ✅ Data Layer

- Railway stations dataset
- Train dataset
- Railcar dataset (1A / 2A / 3A)
- Meals dataset
- Centralized TypeScript models

---

## ✅ Booking Flow

### 🏠 Home Page

- Trip type selection
- Passenger counter
- Railway station autocomplete
- Departure & return date selection
- Form validation
- Booking Context initialization

---

### 🚆 Search Results

- Route filtering
- Multiple trains per route
- Available railcars
- Railcar selection
- Seat availability validation
- Dynamic pricing
- Journey summary

---

### 📝 Review Booking

- Booking summary
- Dynamic passenger cards
- Passenger information form
- Email & phone validation
- Meal selection per passenger
- Extra baggage per passenger
- Promo code support
- Automatic bill calculation
- Taxes calculation
- Discount calculation

---

### 💳 Payment

- Booking summary
- Passenger summary
- Card payment form
- Card number auto formatting (XXXX XXXX XXXX XXXX)
- Expiry date auto formatting (MM/YY)
- CVV validation
- Price summary
- Total calculation
- Payment validation
- Booking stored in Context
- Navigation to Success Page

---

## 📂 Project Structure

```text
src/
│
├── assets/
├── components/
├── context/
├── data/
│   ├── foods.ts
│   ├── stations.ts
│   └── trains.ts
│
├── pages/
│   ├── HomePage/
│   ├── SearchResultsPage/
│   ├── ReviewBookingPage/
│   │   └── components/
│   │       ├── BillDetails
│   │       ├── BookingSummary
│   │       ├── PassengerCard
│   │       └── PromoCode
│   │
│   ├── PaymentPage/
│   │   └── components/
│   │       ├── BookingSummary
│   │       ├── PassengerSummary
│   │       ├── PaymentForm
│   │       └── PriceSummary
│   │
│   └── SuccessPage/
│
├── router/
├── styles/
├── types/
├── utils/
│
├── App.tsx
└── main.tsx
```

---

## 🗂️ TypeScript Models

The application uses strongly typed models for all business entities.

- Booking
- Passenger
- Payment
- Train
- Railcar
- Station
- Food

---

## 🚧 Next Steps

- Success Page
- Booking confirmation summary
- Booking reference number
- Responsive design improvements
- Mobile optimization
- UI polish & animations

---

## 📌 Current Application Flow

```text
Home Page
      │
      ▼
Search Results
      │
      ▼
Review Booking
      │
      ▼
Payment
      │
      ▼
Success
```