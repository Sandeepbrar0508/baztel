import Head from 'next/head';
import images from "../../images/images";

interface MetaTagsProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
}

const MetaTags: React.FC<MetaTagsProps> = ({
  title,
  description,
  keywords,
  image,
  url,
}) => {
  const defaultUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://baztel.co'; // fallback URL
  const pageUrl = url || defaultUrl; // Use the provided URL or fallback

  const defaultLogo = images.Logo.src; // Replace with the path to your website logo
  const pageImage = image || defaultLogo;
  return (
    <Head>
      {/* <title>{title}</title> */}
      {/* <meta name="description" content={description} /> */}
      <meta name="keywords" content={keywords || ''} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="robots" content="index, follow" />

      {/* Open Graph Meta Tags */}
      {/* <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      */}
      <meta property="og:image" content={pageImage} />
      {/* <meta property="og:url" content={pageUrl} /> */}
      {/* <meta property="og:type" content="website" />  */}


      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content={ pageImage ? 'summary_large_image' : 'summary'} />
      {/* <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} /> */}
      <meta name="twitter:image" content={pageImage} /> {/* Provide a default image */}
    </Head>
  );
};

export default MetaTags;
