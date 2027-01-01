import { useState } from 'react';
import { useRouter } from 'next/router';
import styles from '@/styles/Checkout.module.css'
import Cart from "@/components/cart"
import Seo from '@/components/Seo'
import { useCart } from '@/components/cartContext';

const FIELDSETS = [
    { legend: "Who is it for?", fields: [
        { name: "name", label: "Full name", autoComplete: "name" },
        { name: "email", label: "Email", type: "email", autoComplete: "email" },
        { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
    ] },
    { legend: "Where does it go?", fields: [
        { name: "address", label: "Address", autoComplete: "street-address", wide: true },
        { name: "zipcode", label: "ZIP code", autoComplete: "postal-code" },
        { name: "city", label: "City", autoComplete: "address-level2" },
        { name: "country", label: "Country", autoComplete: "country-name" },
    ] },
];

function Checkout({ paymentMode }) {
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const router = useRouter();
    const { items } = useCart();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);
        try {
            const response = await fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...Object.fromEntries(new FormData(e.currentTarget)),
                    items: items.map(({ id, size, nb }) => ({ id, size, quantity: nb })),
                }),
            });
            const payload = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(payload.message || "The payment could not start. Try again.");
            }
            window.location.assign(payload.url);
        } catch (submitError) {
            setError(submitError.message || "The payment could not start. Try again.");
            setSubmitting(false);
        }
    };

    return (
        <div className={styles.checkout}>
            <Seo title="Checkout" description="Delivery details and payment for your Sniky order." />
            <form onSubmit={handleSubmit} className={styles.form}>
                <h1>Checkout</h1>
                {router.query.canceled && <p className={styles.notice}>Payment canceled. Your bag is unchanged.</p>}
                {paymentMode === "test" && (
                    <p className={styles.notice}>
                        Test payment: no money moves. On the Stripe page, use card 4242 4242 4242 4242,
                        any future date and any CVC.
                    </p>
                )}
                {paymentMode === "off" && (
                    <p className={styles.notice}>Payment is not switched on yet, so orders can’t be placed.</p>
                )}
                {FIELDSETS.map(({ legend, fields }) => (
                    <fieldset key={legend}>
                        <legend>{legend}</legend>
                        {fields.map(({ name, label, type = "text", autoComplete, wide }) => (
                            <div key={name} className={wide ? styles.wide : undefined}>
                                <label htmlFor={name}>{label}</label>
                                <input id={name} name={name} type={type} autoComplete={autoComplete} required />
                            </div>
                        ))}
                    </fieldset>
                ))}
                {error && <p className={styles.error} role="alert">{error}</p>}
                <button type="submit" disabled={submitting || items.length === 0 || paymentMode === "off"}>
                    {submitting ? "Opening Stripe…" : "Pay with Stripe"}
                </button>
            </form>
            <Cart />
        </div>
    )
}

export async function getServerSideProps() {
    const key = process.env.STRIPE_SECRET_KEY || "";
    const paymentMode = !key ? "off" : /^(sk|rk)_test_/.test(key) ? "test" : "live";
    return { props: { paymentMode } };
}

export default Checkout;
