import images from '../../../images/images';
import Image from "next/image";
import Link from 'next/link';
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const WhatAnEsim = () => {
    return (
        <section className='privacy-outer position-relative'>
            <img className='aboutwave1 whatanwave3' style={{ width: "auto", height: "auto" }} src={images.WhatAnWave3.src} alt='aboutwave2' />
            <Container>
                <Row className='align-items-center justify-content-between gy-4'>
                    <Col md={7} xl={6} className="pr-4 ">
                        <div className='about-title'>What is an eSIM?</div>
                        <p className='about-p'>
                            An eSIM, or embedded SIM, is a digital SIM that allows you to activate a cellular plan without having to use a physical SIM card. This revolutionary technology is transforming the way we stay connected, offering unparalleled convenience and flexibility. With an eSIM, you can switch between different carriers and plans with just a few taps on your device, making it the perfect solution for frequent travelers and tech-savvy users.
                        </p>
                    </Col>
                    <Col md={5} className='text-center text-lg-end'>
                        <img className='about-img' src={images.whatanEsim.src} alt='about' />
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

export default WhatAnEsim;
