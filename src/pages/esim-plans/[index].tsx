import { GetStaticProps, GetStaticPaths } from "next";
import React, { useState, useEffect } from "react";
import Head from "next/head";
import images from "../../images/images";
import Image from "next/image";
import { Container, Row, Col } from "react-bootstrap";
import Package from "../../components/common/package";
import PackageModal from "../../components/common/packageModal";
import CommonBanner from "@/components/common/CommonBanner";
import { getCountryCode } from "../../store/actions/countryActions";
import { useRouter } from "next/router";
import { Spinner } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { countryMeta } from "@/utils/seoMetaData";
import { countryBannerTitle } from "@/utils/seoBannerTitle";
import Destination1 from "@/components/destinations/destination1";
import Destination2 from "@/components/destinations/destination2";
import Destination3 from "@/components/destinations/destination3";
import Destination4 from "@/components/destinations/destination4";
import Destination5 from "@/components/destinations/destination5";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://baztel.co";

// Dynamic paths: generate all possible dynamic routes
export const getStaticPaths: GetStaticPaths = async () => {
  const paths = Object.keys(countryMeta).map((slug) => ({
    params: { index: `esim-${slug.replace(/\s+/g, "-").toLowerCase()}` },
  }));

  return {
    paths,
    fallback: "blocking", // Use 'blocking' to make Next.js wait for the page to be generated before serving it
  };
};

// Fetch meta data based on the dynamic slug (index)
export const getStaticProps: GetStaticProps = async ({ params }) => {
  const convertSlugToName = (slug: string) => {
    return slug
      .replace(/^esim-/, "")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  const slug =
    params?.index && typeof params.index === "string"
      ? convertSlugToName(params.index).toLowerCase()
      : "";
  const meta = countryMeta[slug] || {
    title: "BazTel eSIM",
    meta_title: "BazTel eSIM",
    description:
      "BazTel eSIM - Your Gateway to Seamless Travel and Big Savings!",
  };

  const bannerTitle =
    countryBannerTitle[slug]?.title || slug || "Popular eSIM Plans";
  return {
    props: {
      meta,
      slug,
      index: params?.index,
      bannerTitle,
    },
    revalidate: 60, // Revalidate after 60 seconds
  };
};

const EsimPage = ({
  meta,
  slug,
  index,
  bannerTitle,
}: {
  meta: { title: string; meta_title:string, description: string };
  slug: string;
  index: string;
  bannerTitle: string;
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const selectedCountry = useSelector(
    (state: RootState) => state.country.selectedCountry
  );
  const country = useSelector((state: RootState) => state.package.country);

  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  // const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedCountry && typeof index === "string") {
      dispatch(getCountryCode(index));
    }
  }, [index, selectedCountry, dispatch]);

  // useEffect(() => {
  //   console.log("Selected Country:", selectedCountry);
  //   if (selectedCountry !== undefined) {
  //     // setLoading(false);
  //   }
  // }, [selectedCountry]);

  const handleOpenModal = (plan: any) => {
    setSelectedPlan(plan);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedPlan(null);
  };

  return (
    <>
      <Head>
        <title>{meta?.title}</title>
        <meta name="title" content={meta?.meta_title || meta?.title} />
        <meta name="description" content={meta?.description} />
        <meta property="og:title" content={meta?.meta_title} />
        <meta property="og:description" content={meta?.description} />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content={meta?.meta_title} />
        <meta name="twitter:description" content={meta?.description} />
        <meta property="og:url" content={`${BASE_URL}/esim-plans/${index}`} />
        <link rel="canonical" href={`${BASE_URL}/esim-plans/${index}`} />
      </Head>
      {/* <CommonBanner
        title={bannerTitle ?? selectedCountry?.name}
        description="Popular Plans"
        class="canada-after"
        flagImage={selectedCountry?.flag}
      /> */}

      { !selectedCountry ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '300px' }}>
          <Spinner animation="border" />
        </div>
      ) : (selectedCountry?.page_type=='destination1' &&  ['Canada','Australia','Thailand','Germany','France','United Arab Emirates','United Kingdom','United States','Ukraine','Japan'].includes(selectedCountry?.name)) ? (
        // <Package
        //   countryCode={selectedCountry?.code}
        //   pageType="home"
        //   onPlanSelect={handleOpenModal}
        // />
        <Destination1 countryCode={selectedCountry?.code}
          pageType="home"
          onPlanSelect={handleOpenModal}
        /> 
      )  : (selectedCountry?.page_type=='destination2' &&  ['Argentina','Vietnam','Switzerland','Sweden','Sri Lanka','Singapore','Armenia','Austria','Chile','South Korea'].includes(selectedCountry?.name)) ? (
        // <Package
        //   countryCode={selectedCountry?.code}
        //   pageType="home"
        //   onPlanSelect={handleOpenModal}
        // />
        <Destination2 countryCode={selectedCountry?.code}
          pageType="home"
          onPlanSelect={handleOpenModal}
        /> 
      ): (selectedCountry?.page_type=='destination3' &&  ['Cambodia','China mainland','Bangladesh','Greece','Colombia','Costa Rica','Belgium','Brazil','Cyprus','Egypt','Finland','Mexico','Italy','Turkey','Spain'].includes(selectedCountry?.name)) ? (
          <Destination3 countryCode={selectedCountry?.code}
            pageType="home"
            onPlanSelect={handleOpenModal}
          /> 
      ) :
       (selectedCountry?.page_type=='destination4' &&  ['Czech Republic','Portugal','Malaysia','Netherlands','Poland',"India","Morocco",'South Africa','Saudi Arabia','Indonesia',"Hungary","New Zealand","Croatia",'Ireland','Israel'].includes(selectedCountry?.name)) ? (
          <Destination4 countryCode={selectedCountry?.code}
            pageType="home"
            onPlanSelect={handleOpenModal}
          /> 
      ) :
      (selectedCountry?.page_type=='destination5' &&  ['Peru'].includes(selectedCountry?.name)) ? (
          <Destination5 countryCode={selectedCountry?.code}
            pageType="home"
            onPlanSelect={handleOpenModal}
          /> 
      ) :
      (selectedCountry?.page_type=='destination1' || selectedCountry?.page_type=='destination2' || selectedCountry?.page_type=='destination3' || selectedCountry?.page_type=='destination4'|| selectedCountry?.page_type=='destination5')? (<Package
          countryCode={selectedCountry?.code}
          pageType="home"
          onPlanSelect={handleOpenModal}
        />)
      : (
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center">
              <img
                src={images.NoData.src}
                alt="No Data"
                className="no-data-image"
              />
            </div>
            <div className="no-data">
              <h2>No Data Available</h2>
              <p>We couldn't find any information for this country.</p>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <PackageModal
          show={showModal}
          handleClose={handleCloseModal}
          plan={selectedPlan}
          country={country}
          pageType="home"
          packageType="new-sim"
        />
      )}
    </>
  );
};

export default EsimPage;
