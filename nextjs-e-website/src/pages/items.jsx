import { useRouter } from 'next/router';
import IntentLink from '@/components/IntentLink';
import Seo from '@/components/Seo';
import ShoeWall from '@/components/ShoeWall';
import { fetchShoes } from '@/lib/shoes';
import styles from '@/styles/Items.module.css';

const FILTERS = [
  { label: 'All pairs', href: '/items' },
  { label: 'Men', href: '/items?gender=homme', gender: 'homme' },
  { label: 'Women', href: '/items?gender=femme', gender: 'femme' },
];

export default function Items({ items }) {
  const { gender } = useRouter().query;
  const current = FILTERS.find((filter) => filter.gender === gender) || FILTERS[0];
  const products = current.gender
    ? items.filter(([, product]) => product?.gender === current.gender)
    : items;

  return (
    <div className={styles.container}>
      <Seo title={current.label} description="Every pair on the Sniky wall, for men and women." />
      <div className={styles.head}>
        <h1>{current.label}</h1>
        <div className={styles.filters}>
          {FILTERS.map((filter) => (
            <IntentLink key={filter.label} href={filter.href} aria-current={filter === current ? 'page' : undefined}>
              {filter.label}
            </IntentLink>
          ))}
        </div>
      </div>
      {products.length > 0
        ? <ShoeWall products={products} />
        : <p>Nothing on this shelf right now.</p>}
    </div>
  );
}

Items.getInitialProps = async () => ({ items: await fetchShoes() });
