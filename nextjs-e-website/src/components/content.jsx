import { useState } from 'react'
import Image from 'next/image'
import styles from '@/styles/content.module.css'
import IntentLink from '@/components/IntentLink'
import ShoeWall from '@/components/ShoeWall'
import { lookOf, productHref } from '@/config/looks'
import { formatPrice } from '@/lib/cart.mjs'

function Stage({ products }) {
  const [selected, setSelected] = useState(0)
  const product = products[selected][1]
  const look = lookOf(product)

  return (
    <section className={styles.stage} style={look.style} aria-label="Featured pairs">
      <div className={styles.scene} key={product.name}>
        <p className={styles.word} aria-hidden="true">{look.word}</p>
        {look.image && (
          <Image className={styles.shoe} src={look.image} alt={product.name} width={1100} height={560} priority />
        )}
      </div>
      <div className={styles.bottom}>
        <div className={styles.pitch}>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <IntentLink href={productHref(product)} className={styles.cta}>
            Get the pair <span>{formatPrice(product.price)}</span>
          </IntentLink>
        </div>
        <ul className={styles.picker}>
          {products.map(([id, entry], index) => {
            const entryLook = lookOf(entry)
            return (
              <li key={id} style={entryLook.style}>
                <button type="button" aria-label={entry.name} aria-pressed={index === selected} onClick={() => setSelected(index)}>
                  {entryLook.image && <Image src={entryLook.image} alt="" width={110} height={58} />}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default function Content({ items }) {
  const products = (items || []).filter(([, product]) => product?.name)
  if (products.length === 0) {
    return <p className={styles.empty}>The shelves are empty right now. Come back soon.</p>
  }

  const story = products.find(([, product]) => lookOf(product).photos.length >= 3)?.[1]

  return (
    <>
      <Stage products={products.slice(0, 5)} />
      <section className={styles.section}>
        <h2>On the wall</h2>
        <ShoeWall products={products} />
      </section>
      {story && (
        <section className={styles.story} style={lookOf(story).style}>
          <div className={styles.photos}>
            {lookOf(story).photos.slice(-3).map((src) => (
              <Image key={src} src={src} alt="" width={1000} height={1000} />
            ))}
          </div>
          <div className={styles.storyText}>
            <h2>{story.name}</h2>
            <p>{story.description}</p>
            <IntentLink href={productHref(story)} className={styles.cta}>See the pair</IntentLink>
          </div>
        </section>
      )}
    </>
  )
}
