
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch , RootState } from "@/store/store";
import images from '../../../images/images';
import { Container, Row, Col } from 'react-bootstrap';


const ChooseSection: React.FC = () => {

  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth.token);

  const handleGetStartedClick = () => {
    if (auth) {
      router.push('/users/dashboard');  
    } else {
      router.push('/login');    
    }
  };

  return (
    <section className="section-space why-baztel testimonial-div why-choose-div about-us-section">
        <img className='aboutwave1' src={images.Aboutwave1.src} style={{ width: "auto", height: "auto" }}  alt='aboutwave1'/>
        <img className='aboutwave2' src={images.Aboutwave2.src} style={{ width: "auto", height: "auto" }}  alt='aboutwave2'/>
        <img src={images.About2.src} style={{ width: "auto", height: "auto" }}  alt='about2'/>
        <Container>
          <Row>
            <Col md={8} className="offset-md-2 col-sm-12">
              <div className="main-title">Why Choose Us?</div>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <div className='about-div'>
                <img src={images.About1.src} style={{ width: "auto", height: "auto" }}  alt='about1'/>
                <div className='about-title1'>Affordability</div>
                <p>
                  Roaming shouldn't break the bank. Our transparent pricing ensures cost-effective communication. 
                  Say goodbye to bill shocks - our eSIM plans fit every budget.
                </p>
              </div>
            </Col>
            <Col md={4}>
              <div className='about-div'>
                <img src={images.About2.src} style={{ width: "auto", height: "auto" }}  alt='about2'/>
                <div className='about-title1'>Availability</div>
                <p>
                  Our eSIMs are ready when you are. No more waiting in airport queues or searching for local SIM cards. 
                  Activate your eSIM instantly, and dive into your travel adventures without delay.
                </p>
              </div>
            </Col>
            <Col md={4}>
              <div className='about-div'>
                <img src={images.About3.src} style={{ width: "auto", height: "auto" }}  alt='about3'/>
                <div className='about-title1'>Broad Coverage</div>
                <p>
                  From bustling cities to remote mountain peaks, our eSIM cards keep you connected. We partner with leading networks worldwide, 
                  offering unparalleled coverage in over 130 countries.
                </p>
              </div>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <div className='about-div'>
                <img src={images.About4.src} style={{ width: "auto", height: "auto" }}  alt='about4'/>
                
                <div className='about-title1'>Exceptional Support</div>
                <p>
                  Need assistance? Our 24/7 customer support team is here to guide you. Whether it's troubleshooting or travel tips,
                  we've got your back.
                </p>
              </div>
            </Col>
            <Col md={4}>
              <div className='about-div'>
                <img src={images.About5.src} style={{ width: "auto", height: "auto" }}  alt='about5'/>
                <div className='about-title1'>Expertise</div>
                <p>
                  Our team comprises seasoned professionals who understand the intricacies of international roaming. We've fine-tuned our eSIM technology to perfection, 
                  ensuring uninterrupted service across continents.
                </p>
              </div>
            </Col>
            <Col md={4}>
              <div className='about-div'>
                <img src={images.About6.src} style={{ width: "auto", height: "auto" }}  alt='about6'/>
                <div className='about-title1'>Reliability</div>
                <p>
                  Trust is our foundation. When you're exploring new horizons, you need a reliable network. BazTel delivers - whether you're navigating ancient streets or 
                  sharing breathtaking sunsets with loved ones.
                </p>
              </div>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <div className='about-div'>
                <img src={images.About7.src} style={{ width: "auto", height: "auto" }}  alt='about7'/>
                <div className='about-title1'>Exceptional Support</div>
                <p>
                  Worried about commitment? We offer a hassle-free refund policy. If our eSIM doesn't meet your expectations,
                  we'll make it right.
                </p>
              </div>
            </Col>
            <Col md={8}>
              <div className='about-div about-expertise-div'>
                <img className='ewave1' src={images.Ewave1.src} style={{ width: "auto", height: "auto" }}  alt='ewave1'/>
                <img className='ewave2' src={images.Ewave2.src} style={{ width: "auto", height: "auto" }}  alt='ewave2'/>
                <img className='about-globe' src={images.About8.src} style={{ width: "auto", height: "auto" }}  alt='about8'/>
                <div className='about-title1 choose-bz'>Choose BazTel</div>
                <p className='p-about'>Let us explore the world together!</p>
                <a className="login-btn view-btn get-started" onClick={handleGetStartedClick}>Get Started</a>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
  );
}

export default ChooseSection;
