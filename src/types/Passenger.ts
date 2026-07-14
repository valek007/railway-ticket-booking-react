import type { Food } from "./Food";

export interface Passenger {
  id: number;
  name: string;
  email: string;
  phone: string;
  meal?: Food;
  extraBaggage: boolean;
}