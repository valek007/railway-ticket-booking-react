# 🚆 Railway Ticket Booking

## 📖 Project Overview

Railway Ticket Booking is a React + TypeScript web application that simulates a modern railway reservation system in India.

Users can search for available trains, select a railcar class, review their booking, enter passenger information, add meals and extra baggage, apply promotional codes, complete payment, and finally receive a booking confirmation.

The application follows a scalable architecture based on reusable React components, Context API for global state management, SCSS modules for styling, and TypeScript for complete type safety.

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

## 🚀 Current Progress

### ✅ Project Setup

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

### Home Page

- Trip type selection
- Passenger counter
- Railway station autocomplete
- Departure & return date selection
- Validation before searching
- Booking Context initialization

### Search Results

- Route filtering
- Multiple trains per route
- Available railcars
- Railcar selection
- Seat availability validation
- Price per class
- Booking summary

### Review Booking

- Booking summary
- Passenger cards generated dynamically
- Passenger information form
- Meal selection per passenger
- Extra baggage per passenger
- Promo code section
- Automatic bill calculation
- Taxes calculation
- Discount support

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

- Payment page
- Payment validation
- Booking confirmation page
- Booking success summary
- Responsive layout improvements
- Mobile optimization
- UI polish and animations

---

## 📌 Current Application Flow

```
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