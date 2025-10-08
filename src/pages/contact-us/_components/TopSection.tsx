import images from '../../../images/images';
import Image from "next/image"; 
import Link from 'next/link';
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const TopSection = () => {
  return (
    <section className='section-space choose-destination mt-5 destination-page'>
    <img className='wave-img' src={images.Wave.src} style={{ height: "auto" }} alt='wave' />
    <Container>
      <Row>
        <Col md={12} className="col-sm-12">
          <div className='main-title responsive-space'>
            At BazTel, we're dedicated to putting our customers first
          </div>
          <p className='contact-description'>
            Do you have any query? Fill the form or email us.
            <br />We'll get back to you promptly. We look forward to hearing from you!
          </p>
          <a href='mailto:support@baztel.co' target='_blank' className='support-btn'>
            <img src={images.Messagec.src} style={{ height: "auto" }} alt='img' />
            <span>support@baztel.co</span>
          </a>
        </Col>
      </Row>
    </Container>
  </section>
  );
}

export default TopSection;
