import LegalPage from "@/components/LegalPage";
import { seller, sellerField } from "@/config/seller";

export default function Confidentialite() {
  return (
    <LegalPage
      title="Privacy"
      description="Data collected for orders and audience measurement."
    >
      <h2>Controller</h2>
      <p>
        {sellerField(seller.name)}. Contact: {sellerField(seller.email)}
      </p>
      <h2>Orders</h2>
      <p>
        Name, email, phone and address are saved to handle the order and prove
        the payment. Legal basis: performance of the contract. Retention: as
        long as accounting rules require.
      </p>
      <h2>Payment</h2>
      <p>
        Card details are entered on Stripe. This site doesn’t store them.
      </p>
      <h2>Audience measurement</h2>
      <p>
        Google Analytics, through Firebase, only starts once you accept it in the
        cookie banner. You can order without accepting.
      </p>
      <h2>Your rights</h2>
      <p>
        Access, correction, deletion, restriction, objection and portability.
        Contact: {sellerField(seller.email)}. You can also complain to the CNIL,
        the French data protection authority.
      </p>
    </LegalPage>
  );
}
