import LegalPage from "@/components/LegalPage";
import { seller, sellerField } from "@/config/seller";

export default function Cgv() {
  return (
    <LegalPage
      title="Terms of sale"
      description="Prices, payment, delivery and returns."
    >
      <h2>Prices</h2>
      <p>
        You pay the price saved on the product page when you order, in US
        dollars. The server works out the total again: a price changed in the
        browser is ignored.
      </p>
      <h2>Payment</h2>
      <p>
        Stripe takes the payment. The order waits for payment until Stripe
        confirms it, then it is marked as paid.
      </p>
      <h2>Delivery</h2>
      <p>
        Shipping is not charged. The address given at checkout is the delivery
        address.
      </p>
      <h2>Right of withdrawal</h2>
      <p>
        When buying at a distance from a seller based in France, a consumer has
        14 days from delivery to change their mind. Send the request
        to: {sellerField(seller.email)}. The refund is due within 14 days of the
        request, using the original payment method.
      </p>
      <h2>Mediation</h2>
      <p>
        A real shop must name its consumer mediator here before it opens to the
        public.
      </p>
    </LegalPage>
  );
}
