import LegalPage from "@/components/LegalPage";

export default function Cookies() {
  return (
    <LegalPage
      title="Cookies"
      description="What the shop keeps in your browser."
    >
      <h2>Needed</h2>
      <p>
        Your bag is kept in your browser’s local storage. It isn’t a
        third-party cookie and isn’t used to follow you.
      </p>
      <h2>Audience measurement</h2>
      <p>
        Firebase Analytics only starts if you accept. You can refuse, or clear
        your choice by deleting the cookie-consent key from local storage.
      </p>
    </LegalPage>
  );
}
