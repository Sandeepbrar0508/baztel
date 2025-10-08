import React from 'react';
import Script from 'next/script';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import images from '../images/images';
import Head from 'next/head';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import ReactHtmlParser from 'react-html-parser';
import Link from 'next/link';
import DestinationSearch from '@/components/common/DestinationSearch';
import FaqSection from '@/components/common/FaqSection';
import WorkingStepSection from '@/components/common/WorkingStepSection';
import TestimonialSection from '@/pages/index/_components/TestimonialSection';
import BannerSection from '@/pages/index/_components/BannerSection';
import WhyBaztelSection from '@/pages/index/_components/WhyBaztelSection';
import PlanSection from '@/pages/index/_components/PlanSection';
import SponserSection from './index/_components/SponserSection';
import OfferSection from './index/_components/OfferSection';

const Index: React.FC = () => {
  const pageUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://baztel.co';; 
  return (
    <>
      <Head>
        <title>Baztel | eSIMs International Travel | 100+ Countries</title>
        <meta name="description" content='Baztel eSIMs international travel solution connects you in 100+ countries. Instant setup, no SIM swap, affordable data—travel smarter, stay connected' />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content="Baztel | eSIMs International Travel | 100+ Countries" />
        <meta property="og:description" content="Baztel eSIMs international travel solution connects you in 100+ countries. Instant setup, no SIM swap, affordable data—travel smarter, stay connected" />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content="Baztel | eSIMs International Travel | 100+ Countries" />
        <meta name="twitter:description" content="Baztel eSIMs international travel solution connects you in 100+ countries. Instant setup, no SIM swap, affordable data—travel smarter, stay connected" />
      </Head>
      <Script id="website-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org/",
          "@type": "WebSite",
          name: "Baztel",
          url: "https://baztel.co/",
          sameAs: [
            "https://baztel.co/",
            "https://www.instagram.com/baztel.co/"
          ],
          description:
            "Baztel eSIMs international travel solution connects you in 100+ countries. Instant setup, no SIM swap, affordable data—travel smarter, stay connected.",
          image:
            "https://baztel.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Ffooter-logo.59fd3487.png&w=256&q=75",
        })}
      </Script>

      <Script id="webpage-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "http://schema.org",
          "@type": "WebPage",
          name: "Baztel | eSIMs International Travel | 100+ Countries",
          description:
            "Baztel eSIMs international travel solution connects you in 100+ countries. Instant setup, no SIM swap, affordable data—travel smarter, stay connected.",
          url: "https://baztel.co/",
          author: {
            "@type": "Person",
            name: "Baztel",
          },
          publisher: {
            "@type": "Organization",
            name: "Baztel",
            logo: {
              "@type": "ImageObject",
              url: "https://baztel.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Ffooter-logo.59fd3487.png&w=256&q=75",
            },
          },
        })}
      </Script>

      <Script id="brand-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "http://schema.org",
          "@type": "Brand",
          name: "Baztel",
          url: "https://baztel.co/",
          logo: "https://baztel.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Ffooter-logo.59fd3487.png&w=256&q=75",
          description:
            "BAZTEL PTY LTD revolutionizes travel connectivity with instant-access eSIMs covering 100+ countries. Our digital SIM technology eliminates expensive roaming charges and unreliable public Wi-Fi. Enjoy secure, high-speed data with no physical SIM swaps needed.",
          sameAs: [
            "https://baztel.co/",
            "https://www.instagram.com/baztel.co/"
          ],
        })}
      </Script>

      <Script id="organization-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "http://schema.org",
          "@type": "Organization",
          name: "Baztel",
          url: "https://baztel.co/",
          logo: "https://baztel.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Ffooter-logo.59fd3487.png&w=256&q=75",
          description:
            "BAZTEL PTY LTD revolutionizes travel connectivity with instant-access eSIMs covering 100+ countries. Our digital SIM technology eliminates expensive roaming charges and unreliable public Wi-Fi. Perfect for business travelers and vacationers alike.",
          founders: [
            {
              "@type": "Person",
              name: "Baztel",
            },
          ],
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+61 0452 484 270",
            contactType: "customer service",
          },
          sameAs: [
            "https://baztel.co/",
            "https://www.instagram.com/baztel.co/"
          ],
        })}
      </Script>

      <Script id="faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What happens if I lose my phone?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Contact us immediately. We’ll suspend your eSIM to prevent unauthorized use.",
              },
            },
            {
              "@type": "Question",
              name: "What about data plans?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "We offer flexible data plans tailored to your needs. No surprises - just transparent pricing.",
              },
            },
            {
              "@type": "Question",
              name: "Is eSIM secure?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes! eSIMs are encrypted and secure. Plus, you won’t risk losing a physical SIM card.",
              },
            },
          ],
        })}
      </Script>

      {/* Main Content */}
      <BannerSection />
      {/* <SponserSection /> */}
      <DestinationSearch pageType="home" />
      <WhyBaztelSection />
      <PlanSection />
      <WorkingStepSection pageType="home" />
      <TestimonialSection />
      {/* <OfferSection /> */}
      <section className='section-space choose-destination mt-0 faq-s'>
        <FaqSection pageType="home" />
      </section>
    </>
  );
};

export default Index;
