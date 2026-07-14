import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./HomePage.css";

import { indianRailwayStations } from "../../data/stations";
import { useBooking } from "../../context/BookingContext";

export default function HomePage() {
  const navigate = useNavigate();
  const { setBooking } = useBooking();

  const [tripType, setTripType] = useState<"oneway" | "round">("oneway");
  const [passengers, setPassengers] = useState(1);

  const [departure, setDeparture] = useState("");
  const [arrival, setArrival] = useState("");

  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const handleSubmit = () => {
    const departureStation = indianRailwayStations.find(
      (station) =>
        station.name.toLowerCase() === departure.trim().toLowerCase()
    );

    const arrivalStation = indianRailwayStations.find(
      (station) =>
        station.name.toLowerCase() === arrival.trim().toLowerCase()
    );

    if (!departureStation || !arrivalStation) {
      alert("Please select valid railway stations.");
      return;
    }

    if (departureStation.code === arrivalStation.code) {
      alert("Departure and arrival stations must be different.");
      return;
    }

    if (!departureDate) {
      alert("Please select a departure date.");
      return;
    }

    if (tripType === "round" && !returnDate) {
      alert("Please select a return date.");
      return;
    }

    setBooking({
      tripType,
      passengers,

      departureStation,
      arrivalStation,

      departureDate,
      returnDate: tripType === "round" ? returnDate : undefined,

      selectedTrain: undefined,
      selectedRailcar: undefined,

      passengerData: Array.from({ length: passengers }, (_, index) => ({
        id: index + 1,
        name: "",
        email: "",
        phone: "",
        meal: undefined,
        extraBaggage: false,
      })),

      promoCode: undefined,
      discount: 0,

      payment: undefined,
    });

    navigate("/search-results");
  };

  return (
    <div className="home">
      {/* HEADER */}
      <div className="header">
        <h1>Let's find that ticket</h1>
        <p>before someone else does.</p>
      </div>

      {/* TOP CONTROLS */}
      <div className="topRow">
        <div className="tripType">
          <label>
            <input
              type="radio"
              checked={tripType === "oneway"}
              onChange={() => setTripType("oneway")}
            />
            One Way
          </label>

          <label>
            <input
              type="radio"
              checked={tripType === "round"}
              onChange={() => setTripType("round")}
            />
            Round Trip
          </label>
        </div>

        <div className="passengers">
          <span>👤</span>

          <button
            type="button"
            onClick={() => setPassengers((p) => Math.max(1, p - 1))}
          >
            −
          </button>

          <span>{passengers}</span>

          <button
            type="button"
            onClick={() => setPassengers((p) => p + 1)}
          >
            +
          </button>
        </div>
      </div>

      {/* STATIONS */}
      <div className="row">
        <input
          type="text"
          placeholder="Departure"
          value={departure}
          onChange={(e) => setDeparture(e.target.value)}
          list="stations"
        />

        <input
          type="text"
          placeholder="Arrival"
          value={arrival}
          onChange={(e) => setArrival(e.target.value)}
          list="stations"
        />
      </div>

      <datalist id="stations">
        {indianRailwayStations.map((station) => (
          <option key={station.code} value={station.name} />
        ))}
      </datalist>

      {/* DATES */}
      <div className="row">
        <input
          type="date"
          value={departureDate}
          onChange={(e) => setDepartureDate(e.target.value)}
        />

        <input
          type="date"
          value={returnDate}
          onChange={(e) => setReturnDate(e.target.value)}
          disabled={tripType === "oneway"}
        />
      </div>

      <button onClick={handleSubmit}>
        Ticket, Please!
      </button>
    </div>
  );
}