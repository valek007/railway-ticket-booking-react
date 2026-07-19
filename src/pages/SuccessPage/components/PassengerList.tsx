import { useBooking } from "../../../context/BookingContext";

import "./PassengerList.scss";

export default function PassengerList(){

    const { booking } = useBooking();

    return(

        <section className="passenger-list">
            <h2>Passengers</h2>
            {booking.passengerData.map((passenger,index)=>(

                <div
                    key={passenger.id}
                    className="passenger"
                >

                    <div>
                        <strong>{passenger.name}</strong>
                        <p>{passenger.email}</p>
                    </div>

                    <div>
                        <p>Coach {booking.selectedRailcar?.tariff}</p>
                        <p>Seat A-{index+1}</p>
                    </div>

                </div>
            ))}
        </section>
    );
}