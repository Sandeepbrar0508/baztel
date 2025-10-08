import Image from "next/image";
import images from '../../images/images';
import React from "react";
import CommonBanner from "@/components/common/CommonBanner";
import IntroductionSection from "./_components/IntroductionSection";
import BillingSection from "./_components/BillingSection";
import RefundSection from "./_components/RefundSection";
import DataUsesSection from "./_components/DataUsesSection";

const Index: React.FC = () => {
  return (
    <>
      
      <CommonBanner title='Terms and Conditions' 
        description=''
        slug='term-and-conditions'
        type='static'
      />
      <section className="privacy-outer">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
             <IntroductionSection />
             <BillingSection/>
             <RefundSection/>
             <DataUsesSection/>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
