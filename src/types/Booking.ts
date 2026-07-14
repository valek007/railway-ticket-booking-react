import type { Passenger } from "./Passenger";
import type { Payment } from "./Payment";
import type { Railcar } from "./Railcar";
import type { Station } from "./Station";
import type { Train } from "./Train";

export interface Booking {
  tripType: "oneway" | "round";

  passengers: number;

  departureStation?: Station;
  arrivalStation?: Station;

  departureDate: string;
  returnDate?: string;

  selectedTrain?: Train;
  selectedRailcar?: Railcar;

  passengerData: Passenger[];

  promoCode?: string;
  discount: number;

  payment?: Payment;
}