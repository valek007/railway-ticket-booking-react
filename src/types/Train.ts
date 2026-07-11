import type { Station } from "./Station";
import type { Railcar } from "./Railcar";

export interface Train {
  id: number;
  trainNumber: string;
  name: string;

  departure: Station;
  arrival: Station;

  departureTime: string;
  arrivalTime: string;

  duration: string;

  railcars: Railcar[];
}