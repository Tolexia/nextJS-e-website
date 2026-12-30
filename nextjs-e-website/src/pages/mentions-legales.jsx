import LegalPage from "@/components/LegalPage";
import { seller, sellerField } from "@/config/seller";

export default function MentionsLegales() {
  return (
    <LegalPage
      title="Legal notice"
      description="Publisher, host and contact."
    >
      <h2>Publisher</h2>
      <p>
        Publication director: {sellerField(seller.publicationDirector)}
      </p>
      <h2>Hosting</h2>
      <p>
        {seller.host}, 440 N Barranca Ave #4133, Covina, CA 91723, United
        States. Google Firebase hosts the database and the images (Google
        Ireland Ltd for European customers).
      </p>
      <h2>Intellectual property</h2>
      <p>
        The texts, photographs and brands shown on this site belong to their
        owners. They may not be reproduced without permission.
      </p>
    </LegalPage>
  );
}
