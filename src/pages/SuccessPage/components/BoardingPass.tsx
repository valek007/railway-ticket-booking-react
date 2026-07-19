import { useBooking } from "../../../context/BookingContext";

import "./BoardingPass.scss";

export default function BoardingPass(){

    const { booking } = useBooking();

    return(

        <section className="boarding-pass">

            <h2>Railway Boarding Pass</h2>
            <div className="ticket">

                <div>
                    <small>FROM</small>
                    <h3>{booking.departureStation?.name}</h3>
                </div>

                <div>
                    ➜
                </div>

                <div>
                    <small>TO</small>
                    <h3>{booking.arrivalStation?.name}</h3>
                </div>
            </div>

            <div className="details">
                <div>
                    <span>Train</span>
                    <strong>{booking.selectedTrain?.name}</strong>
                </div>

                <div>
                    <span>Class</span>
                    <strong>{booking.selectedRailcar?.tariff}</strong>
                </div>

                <div>
                    <span>Date</span>
                    <strong>{booking.departureDate}</strong>
                </div>
            </div>

        </section>
    );
}