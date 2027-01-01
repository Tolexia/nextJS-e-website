import { useEffect, useRef } from 'react';
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import styles from "@/styles/layout.module.css";
import Footer from '@/components/footer'
import CookieBanner from '@/components/CookieBanner'
import Logo from '@/components/Logo'
import Quantity from '@/components/Quantity'
import { useCart } from '@/components/cartContext'
import { lookOf } from '@/config/looks'
import { cartCents, formatCents, lineCents, lineKey, maxQuantity } from '@/lib/cart.mjs'

const LINKS = [
    { href: '/items', label: 'All pairs' },
    { href: '/items?gender=homme', label: 'Men' },
    { href: '/items?gender=femme', label: 'Women' },
    { href: '/about', label: 'About' },
];

function Bag() {
    const { items, cartOpen, setCartOpen, setQuantity } = useCart();
    const dialog = useRef(null);
    const router = useRouter();

    useEffect(() => {
        if (cartOpen && !dialog.current.open) {
            dialog.current.showModal();
        } else if (!cartOpen && dialog.current.open) {
            dialog.current.close();
        }
    }, [cartOpen]);

    useEffect(() => {
        const close = () => setCartOpen(false);
        router.events.on('routeChangeStart', close);
        return () => router.events.off('routeChangeStart', close);
    }, [router.events, setCartOpen]);

    return (
        <dialog
            ref={dialog}
            className={styles.bag}
            aria-labelledby="bag-title"
            onClose={() => setCartOpen(false)}
            onClick={(event) => event.target === dialog.current && setCartOpen(false)}
        >
            <div className={styles.bagInner}>
                <div className={styles.bagHead}>
                    <h2 id="bag-title">Your bag</h2>
                    <button type="button" onClick={() => setCartOpen(false)}>Close</button>
                </div>
                {items.length === 0 ? (
                    <div className={styles.bagEmpty}>
                        <p>Nothing in here yet.</p>
                        <Link href="/items" onClick={() => setCartOpen(false)}>Go to the wall</Link>
                    </div>
                ) : (
                    <>
                        <ul className={styles.lines}>
                            {items.map((item) => {
                                const look = lookOf(item);
                                return (
                                    <li key={lineKey(item)} style={look.style}>
                                        <span className={styles.thumb}>
                                            {look.image && <Image src={look.image} alt="" width={96} height={50} />}
                                        </span>
                                        <div>
                                            <p className={styles.lineName}>{item.name}</p>
                                            <p className={styles.lineSize}>EU {item.size}</p>
                                            <Quantity
                                                label={`${item.name}, EU ${item.size}`}
                                                value={item.nb}
                                                max={maxQuantity(item)}
                                                onChange={(nb) => setQuantity(lineKey(item), nb)}
                                            />
                                        </div>
                                        <div className={styles.lineEnd}>
                                            <span>{formatCents(lineCents(item))}</span>
                                            <button type="button" aria-label={`Remove ${item.name}, EU ${item.size}`} onClick={() => setQuantity(lineKey(item), 0)}>Remove</button>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                        <Link href="/checkout" className={styles.checkout} onClick={() => setCartOpen(false)}>
                            Check out <span>{formatCents(cartCents(items))}</span>
                        </Link>
                    </>
                )}
            </div>
        </dialog>
    );
}

export default function Layout({ children }) {
    const { itemCount, setCartOpen } = useCart();
    const { asPath } = useRouter();

    return (
        <div className={styles.layout}>
            <a className={styles.skip} href="#main">Skip to content</a>
            <header className={styles.header}>
                <Link className={styles.home} href="/" aria-label="Sniky, home"><Logo /></Link>
                <nav className={styles.nav}>
                    {LINKS.map(({ href, label }) => (
                        <Link key={href} href={href} aria-current={asPath === href ? 'page' : undefined}>{label}</Link>
                    ))}
                </nav>
                <button type="button" className={styles.bagButton} onClick={() => setCartOpen(true)}>
                    Bag <span>{itemCount}</span>
                </button>
            </header>
            <main id="main" className={styles.main}>{children}</main>
            <Footer />
            <CookieBanner />
            <Bag />
        </div>
    );
}
