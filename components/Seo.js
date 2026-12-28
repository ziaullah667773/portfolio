import Head from "next/head";
import { profile } from "../data/portfolio";

// Title, description and Open Graph tags for one page, so shared links look good
// on LinkedIn and WhatsApp. "path" is the page address, for example "/projects/dracarys".
// The share picture (1200 × 630) is public/images/share.jpg.
export default function Seo({ title, description, path = "/", type = "website" }) {
  const url = `${profile.siteUrl}${path}`;
  const image = `${profile.siteUrl}/images/share.jpg`;
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href="/icon.svg" />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={profile.name} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Zia Ullah" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
