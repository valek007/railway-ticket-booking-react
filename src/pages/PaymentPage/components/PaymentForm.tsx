import { useBooking } from "../../../context/BookingContext";

import "./PaymentForm.scss";

export default function PaymentForm(){

    const { booking, setBooking } = useBooking();

    const payment = booking.payment ?? {
        method:"card",
        cardHolder:"",
        cardNumber:"",
        expiryDate:"",
        cvv:"",
        paid:false
    };

    const update = (field:string,value:string)=>{

        setBooking({
            ...booking,
            payment:{

                ...payment,

                [field]:value
            }
        });
    };

    const formatCardNumber = (value: string) => {
    return value
        .replace(/\D/g, "")      // solo números
        .slice(0, 16)            // máximo 16 dígitos
        .replace(/(.{4})/g, "$1 ")
        .trim();
    };

    const formatExpiryDate = (value: string) => {
    const numbers = value.replace(/\D/g, "").slice(0, 4);

    if (numbers.length < 3) return numbers;

    return `${numbers.slice(0, 2)}/${numbers.slice(2)}`;
    };

    const formatCVV = (value: string) => {
    return value.replace(/\D/g, "").slice(0, 3);
    };

    return(
        <section className="payment-form">

            <h2>Payment Details</h2>
            <input
                placeholder="Card Holder"
                value={payment.cardHolder}
                onChange={(e)=>update("cardHolder",e.target.value)}
            />

            <input
            type="text"
            placeholder="1234 5678 9012 3456"
            value={payment.cardNumber}
            onChange={(e) =>
                update("cardNumber", formatCardNumber(e.target.value))
            }
            />

            <div className="row">

                <input
                    type="text"
                    placeholder="MM/YY"
                    value={payment.expiryDate}
                    onChange={(e) =>
                        update("expiryDate", formatExpiryDate(e.target.value))
                    }
                />

                <input
                type="password"
                placeholder="CVV"
                value={payment.cvv}
                onChange={(e) =>
                    update("cvv", formatCVV(e.target.value))
                }
                />
            </div>
        </section>
    );
}