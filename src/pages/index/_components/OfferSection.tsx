import images from '../../../images/images';
import Image from "next/image";
import Link from 'next/link';
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const OfferSection: React.FC = () => {
  return (
    <>
    <section className='sponser-section mt-5'>
      <div className='container'>
        <Row>
          <Col md={12}>
             <div className='offer-section'>
                <img className='offerwave' src={images.Offerwave.src} alt='offerwave' />
                <img className='offerbg' src={images.Offerbg.src} alt='offerbg' />
                <div className='offer-inner'>
                  <img src={images.Offtext.src} alt='off-text' />
                  <h2>on your first buy</h2>
                  <p>Promo Code: HR125SF35</p>
                </div>
             </div>
          </Col>
        </Row>
      </div>
    </section>
    </>
  );
}

export default OfferSection;
