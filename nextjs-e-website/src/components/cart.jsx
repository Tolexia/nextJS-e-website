import Image from 'next/image'
import styles from "@/styles/Cart.module.css";
import { useCart } from '@/components/cartContext'
import { lookOf } from '@/config/looks'
import { cartCents, formatCents, lineCents, lineKey } from '@/lib/cart.mjs'

export default function Cart()
{
    const { items } = useCart();

    return (
        <section className={styles.summary} aria-labelledby="summary-title">
            <h2 id="summary-title">Your order</h2>
            {items.length === 0 ? <p>Your bag is empty.</p> : (
                <ul>
                    {items.map((item) => {
                        const look = lookOf(item);
                        return (
                            <li key={lineKey(item)} style={look.style}>
                                <span className={styles.thumb}>
                                    {look.image && <Image src={look.image} alt="" width={96} height={50} />}
                                </span>
                                <span>{item.name}, EU {item.size}{item.nb > 1 ? ` × ${item.nb}` : ''}</span>
                                <span>{formatCents(lineCents(item))}</span>
                            </li>
                        );
                    })}
                </ul>
            )}
            <p className={styles.total}><span>Total</span><span>{formatCents(cartCents(items))}</span></p>
            <p className={styles.note}>Shipping is free. The server checks prices and stock again before payment.</p>
        </section>
    )
}
