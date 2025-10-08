import React, { useState } from 'react';
import images from '../../images/images';
import Image from "next/image";
import FaqSection from '@/components/common/FaqSection';
import { Container, Row, Col } from 'react-bootstrap';
import CommonBanner from '@/components/common/CommonBanner';

const Index: React.FC = () => {
  const [search, setSearch] = useState('');
  return (
    <>
      <CommonBanner
        title='Frequently Asked Questions'
        description='Remember, BazTel is here to keep you connected wherever your adventures take you!'
        slug='faq'
        type='static'

      />
      <section className='privacy-outer faqpage-outer'>
        <img className='faq-wave' src={images.Faqwave.src} alt='faqwave' />
        <img className='faq-wave1' src={images.Aboutwave2.src} alt='aboutwave2' />

        <div className="row justify-content-center mb-4">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="d-flex align-items-center gap-2 ">
              <input
                type='text'
                placeholder='Search FAQs...'
                className='faq-search form-control'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button className='faq-clear-btn btn btn-primary' onClick={() => setSearch('')}>Reset</button>
            </div>
          </div>
        </div>
        <FaqSection search={search} pageType='faq' />
      </section>
    </>
  );
}

export default Index;
