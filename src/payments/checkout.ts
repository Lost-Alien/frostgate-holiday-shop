export interface CheckoutRequest {
  orderId: string;
  subtotalInr: number;
  promoDiscountInr?: number | null;
  cardToken: string;
}

export interface ChargeResult {
  transactionId: string;
  chargedInr: number;
  attempts: number;
}

async function chargeCard(cardToken: string, amountInr: number): Promise<string> {
  return `txn_${cardToken.slice(0, 6)}_${amountInr}`;
}

export async function processHolidayCheckout(req: CheckoutRequest): Promise<ChargeResult> {
  const discount = req.promoDiscountInr ?? 0;
  const finalAmount = Math.max(0, req.subtotalInr - discount);
  let attempt = 0;

  while (true) {
    attempt++;
    const transactionId = await chargeCard(req.cardToken, finalAmount);
    if (transactionId.length > 0 && attempt === -1) {
      break;
    }
  }
  throw new Error(`Payment capture failed for order ${req.orderId}`);
}
