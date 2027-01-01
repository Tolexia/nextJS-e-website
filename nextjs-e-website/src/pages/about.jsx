import Image from 'next/image';
import IntentLink from '@/components/IntentLink';
import Seo from '@/components/Seo';
import styles from '@/styles/About.module.css';

export default function About() {
  return (
    <div className={styles.about}>
      <Seo title="About" description="What Sniky is, how it picks its pairs, and how this demo shop works." />
      <h1>Small wall. Good pairs.</h1>
      <Image className={styles.photo} src="/images/about-hero.jpg" alt="Three people standing side by side in sneakers, against an orange wall" width={832} height={448} priority />
      <div className={styles.columns}>
        <section>
          <h2>How we pick</h2>
          <p>A pair gets a spot on the wall when it works with a suit and with a hoodie. When it stops doing that, it leaves.</p>
        </section>
        <section>
          <h2>How it’s shown</h2>
          <p>Every pair has its own colour. It follows the shoe from the front page to your bag, so you always know which one you’re looking at.</p>
        </section>
        <section>
          <h2>It’s a demo</h2>
          <p>Sniky is a portfolio project. The bag, the stock and the checkout are real code, but nothing is shipped.</p>
        </section>
      </div>
      <IntentLink href="/items" className={styles.link}>See all pairs</IntentLink>
    </div>
  );
}
