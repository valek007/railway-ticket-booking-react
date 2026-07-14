import { useBooking } from "../../../context/BookingContext";

import "./PriceSummary.scss";

export default function PriceSummary(){

    const { booking } = useBooking();

    const ticket =
        booking.selectedRailcar
            ? booking.selectedRailcar.price * booking.passengers
            : 0;

    const meals = booking.passengerData.reduce(
        (sum,p)=>sum+(p.meal?.price ?? 0),
        0
    );

    const baggage = booking.passengerData.filter(
        p=>p.extraBaggage
    ).length*500;

    const taxes = 500;
    const total = ticket+meals+baggage+taxes-booking.discount;

    return(

        <section className="price-summary">

            <h2>Bill Details</h2>

            <div className="row">
                <span>Ticket Fare</span>
                <strong>₹{ticket}</strong>
            </div>

            <div className="row">
                <span>Meals</span>
                <strong>₹{meals}</strong>
            </div>

            <div className="row">
                <span>Extra Baggage</span>
                <strong>₹{baggage}</strong>
            </div>

            <div className="row">
                <span>CGST & SGST</span>
                <strong>₹{taxes}</strong>
            </div>

            <div className="row discount">
                <span>Discount</span>
                <strong>-₹{booking.discount}</strong>
            </div>

            <hr/>

            <div className="row total">
                <span>Total</span>
                <strong>₹{total}</strong>
            </div>
        </section>
    );
}