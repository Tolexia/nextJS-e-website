import Head from 'next/head'

export default function Seo({ title, description }) {
  const fullTitle = title ? `${title} | Sniky` : 'Sniky | Sneakers for the street'
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content="Sniky" />
    </Head>
  )
}
