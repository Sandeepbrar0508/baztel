import images from '../../../images/images';
import Image from "next/image";
import Link from 'next/link';
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const ConnectingSection = () => {
  return (
    <section className='privacy-outer'>
      <Container>
        <Row className='align-items-center'>
          <Col md={7} className="pr-4">
            <div className='about-title'>Connecting the World, One eSIM at a Time</div>
            <p className='about-p m-0'>
              At BazTel, we're more than just a telecom provider - we're your global companion. With a passion for seamless connectivity and a
              commitment to excellence, we've revolutionized travel communication
            </p>
          </Col>
          <Col md={5}>
            <img className='about-img' src={images.About.src} alt='about' />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default ConnectingSection;
