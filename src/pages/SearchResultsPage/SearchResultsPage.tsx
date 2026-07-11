import { useNavigate } from "react-router-dom";

import { useBooking } from "../../context/BookingContext";
import { trains } from "../../data/trains";

import type { Railcar, Train } from "../../types";

import "./SearchResultsPage.scss";

export default function SearchResultsPage() {
  const navigate = useNavigate();

  const { booking, setBooking } = useBooking();

  const departureStation = booking.departureStation;
  const arrivalStation = booking.arrivalStation;

  if (!departureStation || !arrivalStation) {
    return <h2>No search data available.</h2>;
  }

  const availableTrains = trains.filter(
    (train) =>
      train.departure.code === departureStation.code &&
      train.arrival.code === arrivalStation.code
  );

  const handleSelect = (train: Train, railcar: Railcar) => {
    setBooking((prev) => ({
      ...prev,
      selectedTrain: train,
      selectedRailcar: railcar,
    }));

    navigate("/review-booking");
  };

  return (
    <div className="search-results">
      <h1>Available Trains</h1>

      <div className="search-summary">
        <div>
          <strong>From</strong>
          <span>{departureStation.name}</span>
        </div>

        <div>
          <strong>To</strong>
          <span>{arrivalStation.name}</span>
        </div>

        <div>
          <strong>Date</strong>
          <span>{booking.departureDate}</span>
        </div>

        <div>
          <strong>Passengers</strong>
          <span>{booking.passengers}</span>
        </div>
      </div>

      {availableTrains.length === 0 ? (
        <div className="no-results">
          No trains available for this route.
        </div>
      ) : (
        availableTrains.map((train) => (
          <div key={train.id} className="train-card">
            <div className="train-header">
              <div>
                <h2>{train.name}</h2>
                <p>Train #{train.trainNumber}</p>
              </div>

              <div className="duration">
                {train.duration}
              </div>
            </div>

            <div className="times">
              <div>
                <h3>{train.departureTime}</h3>
                <span>{train.departure.name}</span>
              </div>

              <div className="line" />

              <div>
                <h3>{train.arrivalTime}</h3>
                <span>{train.arrival.name}</span>
              </div>
            </div>

            <div className="railcars">
              {train.railcars.map((railcar) => (
                <div
                  key={railcar.id}
                  className={`railcar tariff-${railcar.tariff}`}
                >
                  <h3>{railcar.tariff}</h3>

                  <p className="price">
                    €{railcar.price}
                  </p>

                  <p>
                    Seats available
                  </p>

                  <strong>
                    {railcar.availableSeats}
                  </strong>

                  <button
                    disabled={
                      booking.passengers >
                      railcar.availableSeats
                    }
                    onClick={() =>
                      handleSelect(train, railcar)
                    }
                  >
                    {booking.passengers >
                    railcar.availableSeats
                      ? "Not enough seats"
                      : "Select"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}