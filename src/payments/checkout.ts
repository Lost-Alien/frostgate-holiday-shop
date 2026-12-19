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

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const transactionId = await chargeCard(req.cardToken, finalAmount);
      return { transactionId, chargedInr: finalAmount, attempts: attempt };
    } catch {
      if (attempt === 3) break;
    }
  }
  throw new Error(`Payment capture failed for order ${req.orderId}`);
}
