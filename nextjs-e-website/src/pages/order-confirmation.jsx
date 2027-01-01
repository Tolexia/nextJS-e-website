import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Seo from "@/components/Seo";
import { useCart } from "@/components/cartContext";
import styles from "@/styles/Legal.module.css";

const OrderConfirmation = () => {
    const router = useRouter();
    const { clearCart, hydrated } = useCart();
    const cleared = useRef(false);
    const sessionId = typeof router.query.session_id === "string" ? router.query.session_id : "";

    useEffect(() => {
        if (!sessionId || !hydrated || cleared.current) {
            return;
        }
        cleared.current = true;
        clearCart();
    }, [sessionId, hydrated, clearCart]);

    return (
        <div className={styles.article}>
            <Seo title="Order" description="Status of your Sniky order." />
            {sessionId ? (
                <>
                    <h1>Your pair is yours</h1>
                    <p>Stripe accepted the payment. We mark the order as paid as soon as Stripe confirms it.</p>
                </>
            ) : (
                <>
                    <h1>No order here</h1>
                    <p>This page opens after a payment. No payment is linked to it right now.</p>
                </>
            )}
            <p><Link href="/items">Back to the wall</Link></p>
        </div>
    );
};

export default OrderConfirmation;
