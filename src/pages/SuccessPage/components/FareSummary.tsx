import { useBooking } from "../../../context/BookingContext";

import "./FareSummary.scss";

export default function FareSummary(){

    const { booking } = useBooking();

    const ticket =
        (booking.selectedRailcar?.price ?? 0) *
        booking.passengers;

    const meals = booking.passengerData.reduce(

        (sum,p)=>sum+(p.meal?.price ?? 0),

        0

    );

    const baggage =
        booking.passengerData.filter(

            p=>p.extraBaggage

        ).length*500;

    const taxes = 500;

    const total =
        ticket+
        meals+
        baggage+
        taxes-
        booking.discount;

    return(

        <section className="fare-summary">

            <h2>Fare Summary</h2>
            <div><span>Ticket Fare</span><strong>₹{ticket}</strong></div>
            <div><span>Meals</span><strong>₹{meals}</strong></div>
            <div><span>Extra Baggage</span><strong>₹{baggage}</strong></div>
            <div><span>CGST & SGST</span><strong>₹{taxes}</strong></div>

            <div className="discount">
                <span>Discount</span>
                <strong>-₹{booking.discount}</strong>
            </div>

            <hr/>

            <div className="total">
                <span>Total Paid</span>
                <strong>₹{total}</strong>
            </div>
        </section>
    );
}