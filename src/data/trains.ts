import type { Train, Railcar } from "../types";
import { indianRailwayStations } from "./stations";

const station = (name: string) =>
  indianRailwayStations.find((s) => s.name === name)!;

const createRailcars = (
  first: number,
  second: number,
  third: number
): Railcar[] => [
  {
    id: 1,
    name: "First AC",
    tariff: "1A",
    availableSeats: first,
    reservedSeats: 20 - first,
    price: 1200,
  },
  {
    id: 2,
    name: "Second AC",
    tariff: "2A",
    availableSeats: second,
    reservedSeats: 48 - second,
    price: 800,
  },
  {
    id: 3,
    name: "Third AC",
    tariff: "3A",
    availableSeats: third,
    reservedSeats: 72 - third,
    price: 450,
  },
];

const createTrain = (
  id: number,
  trainNumber: string,
  name: string,
  departure: string,
  arrival: string,
  departureTime: string,
  arrivalTime: string,
  duration: string,
  firstSeats: number,
  secondSeats: number,
  thirdSeats: number
): Train => ({
  id,
  trainNumber,
  name,
  departure: station(departure),
  arrival: station(arrival),
  departureTime,
  arrivalTime,
  duration,
  railcars: createRailcars(firstSeats, secondSeats, thirdSeats),
});

export const trains: Train[] = [
  createTrain(
    1,
    "12001",
    "Shatabdi Express",
    "New Delhi",
    "Mumbai Central",
    "06:00",
    "14:20",
    "8h 20m",
    12,
    24,
    40
  ),

  createTrain(
    2,
    "12952",
    "Rajdhani Express",
    "New Delhi",
    "Mumbai Central",
    "08:00",
    "16:30",
    "8h 30m",
    8,
    18,
    35
  ),

  createTrain(
    3,
    "12301",
    "Howrah Rajdhani",
    "New Delhi",
    "Kolkata Howrah",
    "17:00",
    "07:30",
    "14h 30m",
    10,
    20,
    45
  ),
];