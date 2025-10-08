import images from "../../images/images";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Head from "next/head";
import { staticMeta } from "@/utils/seoMetaData";
import { staticBannerTitle } from "@/utils/seoBannerTitle";

interface bannerProps {
  title: string;
  description: string;
  slug?: string;
  type?: string;
  class?: string;
  flagImage?: any;
}

const CommonBanner: React.FC<bannerProps> = (props: bannerProps) => {
  const { title, type, slug, class: className, flagImage, description } = props;

  const meta = slug ? staticMeta[slug] : null;
  const meta_title = meta?.meta_title || title;
  const pageTitle = meta?.title || title;
  const meta_description = meta?.description || description;
  const bannerTitle =
    type === "static" && slug
      ? typeof staticBannerTitle[slug] === "string"
        ? staticBannerTitle[slug]
        : staticBannerTitle[slug]?.title || title
      : title;

  return (
    <>
      <Head>
        {type === "static" && (
          <>
            <title>{pageTitle}</title>
            <meta name="description" content={meta_description} />
            <meta property="og:title" content={meta_title} />
            <meta property="og:description" content={meta_description} />
            <meta property="og:type" content="website" />
            <meta name="twitter:title" content={meta_title} />
            <meta name="twitter:description" content={meta_description} />
            <meta
              property="og:url"
              content={`${process.env.NEXT_PUBLIC_APP_URL}/${slug}`}
            />
            <link
              rel="canonical"
              href={`${process.env.NEXT_PUBLIC_APP_URL}/${slug}`}
            />
          </>
        )}
      </Head>
      <section className={`banner-section inner-page-banner ${className}`}>
        {flagImage && (
          <div className="canada-after-flag">
            <img src={flagImage} alt="img" />
          </div>
        )}
        <img
          className="footer-wave"
          src={images.Footerwave.src}
          alt="footer-wave"
        />
        <Container>
          <Row>
            <Col md={10} className="offset-md-1 col-sm-12">
              <h1 className="banner-title inner-banner-title">{bannerTitle}</h1>
              <p className="banner-text">{description}</p>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default CommonBanner;
