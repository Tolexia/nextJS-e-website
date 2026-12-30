import Seo from "@/components/Seo";
import { seller, sellerField, sellerIsComplete } from "@/config/seller";
import styles from "@/styles/Legal.module.css";

export default function LegalPage({ title, description, children }) {
  return (
    <article className={styles.article}>
      <Seo title={title} description={description} />
      <h1>{title}</h1>
      {sellerIsComplete() ? (
        <>
          <p>{seller.name}, {sellerField(seller.legalForm)}</p>
          <p>{seller.address}</p>
          <p>SIRET: {seller.siret}</p>
          <p>VAT: {sellerField(seller.vatNumber)}</p>
          <p>Contact: {seller.email}{seller.phone ? ` / ${seller.phone}` : ""}</p>
        </>
      ) : (
        <p className={styles.notice}>
          Sniky is a demo shop: no company sells through it and nothing is shipped.
          These pages show what a real shop would publish.
        </p>
      )}
      {children}
    </article>
  );
}
