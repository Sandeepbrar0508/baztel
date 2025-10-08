import React from 'react'
import images from '../../../images/images';
import Image from "next/image";
import { Container, Row, Col } from 'react-bootstrap';
 const PartnershipCard = () => {
  return (
    <div>
        <section className='partnership-card section-space why-baztel mt-0'>
        <img className='aboutwave1' style={{ width: "auto", height: "auto" }} src={images.Aboutwave1.src} alt='aboutwave1' />
        <img className='aboutwave2' style={{ width: "auto", height: "auto" }} src={images.Aboutwave2.src} alt='aboutwave2' />
            <Container>
            <Row>
            <Col md={8} className="offset-md-2 col-sm-12 mb-4">
              <div className="main-title">Why Partner With Us?</div>
              {/* <p className="p-text">It is a long established fact that a reader will be distracted</p> */}
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <div className='about-div'>
                <img style={{ width: "auto", height: "auto" }} src={images.GrowIcon.src} alt='about1' />
                <div className='about-title1'>Grow with Us</div>
                <p>
                Partner with BazTel and be part of a brand that values customer-centricity and innovation.
                </p>
              </div>
            </Col>
            <Col md={4}>
              <div className='about-div'>
                <img style={{ height: "auto" }} src={images.earnIcon.src} alt='about2' />
                <div className='about-title1'>Earn More, Effortlessly</div>
                <p>
                Enjoy attractive commission rates and watch your revenue grow with every eSIM sale.
                </p>
              </div>
            </Col>
            <Col md={4}>
              <div className='about-div'>
                <img style={{ width: "auto", height: "auto" }} src={images.expandIcon.src} alt='about3' />
                <div className='about-title1'>Expand Your Reach</div>
                <p>
                Promote a product that connects travellers in over 130 countries, enhancing your global influence.
                </p>
              </div>
            </Col>
          </Row>
          <Row className='d-flex justify-content-center mt-md-3 mt-sm-0'>
            <Col md={8}>
            <Row>
                <Col md={6}>
                <div className='about-div mt-md-3 mt-sm-0'>
                <img style={{ width: "auto", height: "auto" }} src={images.insightIcon.src} alt='about3' />
                <div className='about-title1'>Real-Time Insights</div>
                <p>
                Access an easy-to-use dashboard to track your sales and earnings, helping you to optimise your strategy.
                </p>
              </div>
                </Col>
                <Col md={6}>
                <div className='about-div mt-md-3 mt-sm-0'>
                <img style={{ width: "auto", height: "auto" }} src={images.flexibleIcon.src} alt='about3' />
                <div className='about-title1'>Flexible Payouts</div>
                <p>
                Benefit from timely and flexible payout options that fit your financial needs.
                </p>
              </div>
                </Col>
            </Row>
            </Col>
          </Row>
            </Container>
        </section>
    </div>
  )
}

export default PartnershipCard;
