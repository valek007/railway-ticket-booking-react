export interface Payment {
  method: "card" | "paypal";
  cardHolder?: string;
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  paid: boolean;
}