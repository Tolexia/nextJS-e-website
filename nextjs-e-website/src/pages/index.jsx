import Content from '@/components/content'
import Seo from '@/components/Seo'
import { fetchShoes } from '@/lib/shoes'

function Home({ items }) {
  return (
    <>
      <Seo description="Sniky picks the pairs worth walking out in: Nike, New Balance, Adidas and limited editions." />
      <Content items={items} />
    </>
  )
}
Home.getInitialProps = async () => ({ items: await fetchShoes() })
export default Home;
