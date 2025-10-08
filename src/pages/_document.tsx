import { Html, Head, Main, NextScript } from "next/document";
import Script from 'next/script';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.png" />
      </Head>
      <body>  
      <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_GOOGLE_TAG_MANAGER}`}
      height="0" width="0" style={{display:"none", visibility:"hidden"}}></iframe></noscript>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
