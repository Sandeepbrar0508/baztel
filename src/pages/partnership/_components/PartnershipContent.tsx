import React from 'react'
import images from '../../../images/images';
import Image from "next/image";
import { Container, Row, Col } from 'react-bootstrap';

const PartnershipContent = () => {
    return (
        <div>
            <section className='privacy-outer'>
                <Container>
                    <Row className='align-items-center'>
                        <Col md={6} className="pr-4">
                            <div className='about-title'>Our Approach</div>
                            <p className='about-p'>
                                Unlock a world of earning potential and growth by joining BazTel’s Affiliate Program, where your influence can help travellers stay connected globally while you reap the rewards!
                            </p>
                        </Col>
                        <Col md={6} className='text-center partnerRight'>
                            <img className='about-img' src={images.partnerRight.src} alt='about' />
                        </Col>
                    </Row>
                </Container>
            </section>
        </div>
    )
}

export default PartnershipContent;