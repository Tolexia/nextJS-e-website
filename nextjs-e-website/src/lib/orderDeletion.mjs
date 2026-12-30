// A Stripe Checkout session lives 24 hours. One more hour leaves time for the webhook.
const PAYMENT_WINDOW_MS = 25 * 60 * 60 * 1000;

// While a customer can still pay, the order holds reserved stock: without it, the payment
// could not be recorded and the stock could not be given back.
export function isAwaitingPayment(order, now = Date.now()) {
  return order?.status === "en attente de paiement"
    && !order.restored
    && now - Date.parse(order.date) < PAYMENT_WINDOW_MS;
}
