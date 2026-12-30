import { useState } from 'react';
import Image from 'next/image'
import { query, getDatabase, ref, orderByChild, equalTo, get } from "firebase/database"
import styles from '@/styles/Product.module.css'
import firebase_app from "@/components/config"
import IntentLink from '@/components/IntentLink'
import Quantity from '@/components/Quantity'
import Seo from '@/components/Seo'
import { useCart } from '@/components/cartContext'
import { lookOf } from '@/config/looks'
import { formatPrice, lineKey, maxQuantity } from '@/lib/cart.mjs'
import { offeredSizes } from '@/lib/sizes.mjs'

function struckPrice(price, discount) {
    const percent = Number.parseInt(discount, 10);
    const current = Number.parseFloat(price);
    if (!Number.isFinite(percent) || percent <= 0 || percent >= 100) {
        return null;
    }
    if (!Number.isFinite(current)) {
        return null;
    }
    return (current / (1 - percent / 100)).toFixed(2);
}

function stockLabel(sizes, chosen, available) {
    if (sizes.length === 0) {
        return "Not available to order yet";
    }
    if (sizes.every(({ stock }) => stock === 0)) {
        return "Sold out in every size";
    }
    if (!chosen) {
        return "Pick your size";
    }
    if (available === 0) {
        return `All the pairs you can order in EU ${chosen.size} are in your bag`;
    }
    return chosen.stock <= 5 ? `Only ${chosen.stock} left in EU ${chosen.size}` : `EU ${chosen.size} is in stock`;
}

function ProductView({ item }) {
    const { addItem, items: cartItems } = useCart();
    const [count, setCount] = useState(1);
    const [shot, setShot] = useState(0);
    const [size, setSize] = useState(null);
    const [sizeMissing, setSizeMissing] = useState(false);
    const look = lookOf(item);
    // A single photo shows the same thing as the cutout.
    const shots = look.cutout
        ? [look.cutout, ...(look.photos.length > 1 ? look.photos : [])]
        : look.photos;
    const onStage = Boolean(look.cutout) && shot === 0;

    const previousPrice = struckPrice(item.price, item.discount);
    const sizes = offeredSizes(item);
    const orderable = sizes.some(({ stock }) => stock > 0);
    const chosen = sizes.find((entry) => entry.size === size);
    const pair = { ...item, size };
    const inCart = cartItems.find((entry) => lineKey(entry) === lineKey(pair))?.nb || 0;
    const available = Math.max(0, maxQuantity(pair) - inCart);
    // Before a size is picked, the quantity stays at one.
    const max = chosen ? available : Number(orderable);
    const quantity = Math.min(count, max);

    const addToBag = () => {
        if (!chosen) {
            setSizeMissing(true);
            return;
        }
        addItem(pair, quantity);
        setCount(1);
    };

    return (
        <article className={styles.product} style={look.style}>
            <Seo title={item.name} description={item.description || item.name} />
            <div className={styles.gallery}>
                <div className={styles.frame}>
                    {onStage && <p className={styles.word} aria-hidden="true">{look.word}</p>}
                    {shots[shot] && (
                        <Image
                            className={onStage ? styles.cutout : styles.photo}
                            src={shots[shot]}
                            alt={item.name}
                            width={1000}
                            height={onStage ? 520 : 1000}
                            priority
                        />
                    )}
                </div>
                {shots.length > 1 && (
                    <div className={styles.thumbs}>
                        {shots.map((src, index) => (
                            <button
                                key={src}
                                type="button"
                                aria-label={`Photo ${index + 1}`}
                                aria-pressed={index === shot}
                                onClick={() => setShot(index)}
                            >
                                <Image src={src} alt="" width={90} height={90} />
                            </button>
                        ))}
                    </div>
                )}
            </div>
            <div className={styles.infos}>
                <p className={styles.brand}>{item.brand}</p>
                <h1>{item.name}</h1>
                <p className={styles.description}>{item.description}</p>
                <p className={styles.price}>
                    {formatPrice(item.price)}
                    {previousPrice && <> <s>{formatPrice(previousPrice)}</s> <span>−{Number.parseInt(item.discount, 10)}%</span></>}
                </p>
                {sizes.length > 0 && (
                    <fieldset className={styles.sizes}>
                        <legend>Size (EU)</legend>
                        {sizes.map((entry) => (
                            <label key={entry.size}>
                                <input
                                    type="radio"
                                    name="size"
                                    value={entry.size}
                                    checked={entry.size === size}
                                    disabled={entry.stock === 0}
                                    onChange={() => { setSize(entry.size); setCount(1); setSizeMissing(false); }}
                                />
                                <span>{entry.size}</span>
                            </label>
                        ))}
                    </fieldset>
                )}
                <p className={sizeMissing ? styles.missingSize : styles.stock} role="status">
                    {sizeMissing ? "Pick a size first" : stockLabel(sizes, chosen, available)}
                </p>
                <div className={styles.buy}>
                    <Quantity label={item.name} value={quantity} min={Math.min(1, max)} max={max} onChange={setCount} />
                    <button
                        type="button"
                        className={styles.add}
                        disabled={max === 0}
                        onClick={addToBag}
                    >
                        Add to bag
                    </button>
                </div>
            </div>
        </article>
    )
}

function Product({ item }) {
    if (!item) {
        return (
            <div className={styles.missing}>
                <Seo title="Pair not found" description="This pair is not on the Sniky wall." />
                <h1>This pair is gone</h1>
                <p>It may have been renamed or taken off the wall.</p>
                <IntentLink href="/items">See all pairs</IntentLink>
            </div>
        );
    }
    return <ProductView key={item.id} item={item} />;
}

Product.getInitialProps = async (context) => {
    const productName = context.query.id;
    if (!productName || Array.isArray(productName)) {
        return { item: null };
    }
    const db = getDatabase(firebase_app);
    const snapshot = await get(query(ref(db, 'shoes'), orderByChild('name'), equalTo(productName)));
    const value = snapshot.val();
    if (!value) {
        return { item: null };
    }
    const [id, data] = Object.entries(value)[0];
    return {
        item: { ...data, id }
    };
}

export default Product
