import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "@/styles/CookieBanner.module.css";

const STORAGE_KEY = "cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem(STORAGE_KEY)) {
      setVisible(true);
    }
  }, []);

  const choose = (value) => {
    window.localStorage.setItem(STORAGE_KEY, value);
    setVisible(false);
    if (value === "accepted") {
      window.dispatchEvent(new Event("cookie-consent-accepted"));
    }
  };

  if (!visible) {
    return null;
  }

  return (
    <div className={styles.banner} role="dialog" aria-label="Cookies">
      <p>
        Audience measurement stays off unless you accept.
        <Link href="/cookies"> Learn more</Link>
      </p>
      <div className={styles.actions}>
        <button type="button" onClick={() => choose("refused")}>Refuse</button>
        <button type="button" onClick={() => choose("accepted")}>Accept</button>
      </div>
    </div>
  );
}
