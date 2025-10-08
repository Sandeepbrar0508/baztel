import images from '../../../images/images';
import Image from "next/image";
import Link from 'next/link';
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const WhyBaztelSection: React.FC = () => {
  return (
    <section className='section-space why-baztel'>
      <img className='wave-2' src={images.Wave2.src} style={{ height: "auto" }} alt='wave2' />

      <Container>
        <Row>
          <Col md={8} className="offset-md-2 col-sm-12">
            <div className='main-title'>Why BazTel?</div>
            {/* <p className='p-text'>It is a long established fact that a reader will be distracted</p> */}
          </Col>
        </Row>
        <Row className='mt-5 custom-row baztel-row'>
          <Col md={4}>
            <div className='baztel-div'>
              <img className='arc1' src={images.Arc1.src} style={{ height: "auto" }} alt='arc1' />

              <img className='globe' src={images.GlobCoverage.src} style={{ height: "auto" }} alt='Global Coverage' />

              <div className='baztel-title'>Global Coverage</div>
              <p className='m-0'>
                Our travel eSIM makes it easy to stay connected worldwide. No need to change SIM cards in every country - just activate once and go. Discover global eSIM options with unlimited data plans. Whether you need the best global data eSIM or flexible eSIM data plans, we’ve got you covered.
              </p>
            </div>
          </Col>
          <Col md={8}>
            <div className='baztel-div security'>
              <img className='arc2' src={images.Arc2.src} style={{ height: "auto" }} alt='arc2' />
              <img className='badge-img' src={images.Security.src} style={{ height: "auto" }} alt='Security' />
              <div className='baztel-title'>Security</div>
              <p>
                Public Wi-Fi can be risky due to cyber threats. With our global eSIM unlimited data plans, you don’t need to rely on an unsafe network. We offer eSIM data plans from the best global eSIM providers, so you discover global eSIM options that keep you protected and connected wherever you go.
              </p>
            </div>
          </Col>
        </Row>
        <Row className='baztel-row'>
          <Col md={8}>
            <div className='baztel-div esim-convenience'>
              <Row>
                <Col md={5}>
                  <img className='hand-img' src={images.eSIMConvenience.src} style={{ height: "auto" }} alt='eSIM Convenience' />

                </Col>
                <Col md={7}>
                  <div className='baztel-title'>eSIM Convenience</div>
                  <p>
                    Our eSIM is simple and stress-free. No need to hunt for a physical SIM - just download it before your trip and you’re ready.  It gives you instant internet the moment you land, whether you’re booking a cab, checking maps, or searching for local spots. It's the best global eSIM choice for smooth travel.
                  </p>

                </Col>
              </Row>
            </div>
          </Col>
          <Col md={4}>
            <div className='baztel-div cost-saving'>
              <img className='arc4' src={images.Arc3.src} style={{ height: "auto" }} alt='arc3' />
              <div className='baztel-title'>Cost Savings</div>
              <p>
                With our global eSIM unlimited data plans, you don’t have to worry about high roaming charges. You can choose from affordable eSIM data plans that fit your budget and help you avoid surprise bills. Whether you’re looking for the best ​global eSIM unlimited data plans for your trip, we’ve got the right plan for you.
              </p>
              <img className='object' src={images.CostSaving.src} style={{ height: "auto" }} alt='Cost Savings' />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default WhyBaztelSection;
