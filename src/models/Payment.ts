interface CardPayment {
  method: "card";
  cardNumber: string;
  expiry: string;
}

interface UpiPayment {
  method: "upi";
  upiId: string;
}

interface CodPayment {
  method: "cod";
}

export type Payment = CardPayment | UpiPayment | CodPayment;
