import images from '../../../images/images';
import Image from "next/image";
import Link from 'next/link';
import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'

const WhatIsOurOffer = () => {
    return (
        <section className="section-space why-baztel testimonial-div why-choose-div about-us-section">
            <img className='aboutwave1 whatanwave1' style={{ width: "auto", height: "auto" }} src={images.WhatAnWave1.src} alt='aboutwave1' />
            <img className='aboutwave2 whatanwave2' style={{ width: "auto", height: "auto" }} src={images.WhatAnWave2.src} alt='aboutwave2' />
            <Container>
                <Row>
                    <Col md={8} className="offset-md-2 col-sm-12">
                        <div className="main-title">What is Our Offer?</div>
                        <p className="p-text mb-4">At BazTel, we believe in “Roaming Globally, Connecting Locally”.  Our eSIM service embodies this
                            motto by providing seamless connectivity no matter where your travels take you.
                            Here&apos;s how BazTel helps you stay connected.
                        </p>
                    </Col>
                </Row>
                <Row className='gy-4'>
                    <Col md={6}>
                        <div className='about-div'>
                            <img style={{ width: "auto", height: "auto" }} src={images.GlobalCoverage.src} alt='about1' />
                            <div className='about-title1'>Global Coverage</div>
                            <p>
                                With BazTel&apos;s eSIM, you can access a wide range of international carriers, ensuring you have coverage in over 130 countries. Say goodbye to the hassle of swapping SIM cards or dealing with expensive roaming charges.
                            </p>
                        </div>
                    </Col>
                    <Col md={6}>
                        <div className='about-div'>
                            <img style={{ height: "auto" }} src={images.LocalRates.src} alt='about2' />
                            <div className='about-title1'>Local Rates</div>
                            <p>
                                Enjoy local rates and avoid exorbitant roaming fees. BazTel&apos;s eSIM allows you to connect to local networks at local prices, making it easier and more affordable to stay in touch with family, friends, and colleagues.
                            </p>
                        </div>
                    </Col>
                    <Col md={6}>
                        <div className='about-div'>
                            <img style={{ width: "auto", height: "auto" }} src={images.InstantActivation.src} alt='about3' />
                            <div className='about-title1'>Instant Activation</div>
                            <p>
                                Activate your eSIM instantly through our user-friendly app. No more waiting for physical SIM cards to arrive or dealing with complicated activation processes.
                            </p>
                        </div>
                    </Col>
                    <Col md={6}>
                        <div className='about-div'>
                            <img style={{ width: "auto", height: "auto" }} src={images.EcoFriendly.src} alt='about3' />
                            <div className='about-title1'>Eco-Friendly</div>
                            <p>
                                By eliminating the need for physical SIM cards, BazTel&apos;s eSIM is a more sustainable choice, reducing plastic waste and the environmental impact of traditional SIM cards.
                            </p>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}

export default WhatIsOurOffer;