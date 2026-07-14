export interface Payment {
  method: "card";

  cardHolder: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;

  paid: boolean;
}