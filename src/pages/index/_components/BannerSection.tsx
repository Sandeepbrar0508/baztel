import images from '../../../images/images';
import Image from "next/image"; 
import Link from 'next/link';
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const BannerSection: React.FC = () => {
  return (
    <>
    {/* <section className='banner-section'>
      <img className='scanner' src={images.Scanner.src} style={{ height: "auto" }} alt='scanner' />
      <img className='esim-img' src={images.Esim.src} style={{ height: "auto" }} alt='esim' />
      <Container>
        <Row>
          <Col md={10} className="offset-md-1">
            <h1 className='banner-title'>
              Choose Your <img src={images.Text.src} style={{ height: "auto" }} alt='text' /> Plan
            </h1>
            <p className='banner-text'>
              BazTel eSIM - Your Gateway to Seamless Travel and Big Savings!
            </p>
            <img className='map-img' src={images.Map.src} style={{ height: "auto" }} alt='map' />
            <a className='down-arrow bounce' ><i className="fa-solid fa-chevron-down"></i></a>
          </Col>
        </Row>
      </Container>
    </section> */}

    <section className='updated-banner'>
        <img src={images.Homebanner.src} style={{ maxWidth: '100%' }} alt='homebanner' />
    </section>
    </>
  );
}

export default BannerSection;
