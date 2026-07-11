export interface PromoCode {
  code: string;
  discount: number;
  type: "percentage" | "fixed";
  active: boolean;
}