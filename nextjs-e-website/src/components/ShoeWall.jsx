import Image from 'next/image'
import IntentLink from '@/components/IntentLink'
import { lookOf, productHref } from '@/config/looks'
import { formatPrice } from '@/lib/cart.mjs'
import { readStock } from '@/lib/stock.mjs'
import styles from '@/styles/ShoeWall.module.css'

// Pairs standing on shop shelves; a pair lights up its own colour on hover.
export default function ShoeWall({ products }) {
  return (
    <ul className={styles.wall}>
      {products.map(([id, product]) => {
        const look = lookOf(product)
        return (
          <li key={id} style={look.style}>
            <IntentLink href={productHref(product)} className={styles.pair}>
              <span className={styles.niche}>
                {look.image && (
                  <Image
                    className={look.cutout ? styles.cutout : styles.photo}
                    src={look.image}
                    alt=""
                    width={550}
                    height={290}
                  />
                )}
              </span>
              <span className={styles.tag}>
                <span className={styles.brand}>{product.brand}</span>
                <span className={styles.name}>{product.name}</span>
                <span className={styles.price}>
                  {readStock(product.stock) === 0 ? 'Sold out' : formatPrice(product.price)}
                </span>
              </span>
            </IntentLink>
          </li>
        )
      })}
    </ul>
  )
}
