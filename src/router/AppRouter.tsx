import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage/HomePage";
import SearchResultsPage from "../pages/SearchResultsPage/SearchResultsPage";
import ReviewBookingPage from "../pages/ReviewBookingPage/ReviewBookingPage";
import PaymentPage from "../pages/PaymentPage/PaymentPage";
import SuccessPage from "../pages/SuccessPage/SuccessPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route path="/" element={<HomePage />} />

        {/* Search results */}
        <Route path="/search-results" element={<SearchResultsPage />} />

        {/* Review booking */}
        <Route path="/review-booking" element={<ReviewBookingPage />} />

        {/* Payment */}
        <Route path="/payment" element={<PaymentPage />} />

        {/* Success */}
        <Route path="/success" element={<SuccessPage />} />
      </Routes>
    </BrowserRouter>
  );
}