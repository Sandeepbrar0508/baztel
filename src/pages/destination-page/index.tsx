import images from '../../images/images';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Image from "next/image"; 
import DestinationSearch from '@/components/common/DestinationSearch';
import React from 'react';
import CommonBanner from '@/components/common/CommonBanner';
import { Container, Row, Col } from 'react-bootstrap';
import Accordion from 'react-bootstrap/Accordion';
import FaqSection from '@/components/common/FaqSection';

const Index: React.FC = () => {
  return (
    <>
      <section className='destination-banner'>
        <Container>
          <Row>
            <Col md={12}>
              <div className='offer-section'>
                <img className='offerwave' src={images.Offerwave.src} alt='offerwave' />
                <img className='coin1' src={images.Coin.src} alt='coin' />
                <img className='coin2' src={images.Coin.src} alt='coin' />
                <div className='offer-inner destination-offer-inner'>
                  <h2><img src={images.Offtext.src} alt='off-text' /> on your first buy</h2>
                  <p>Promo Code: HR125SF35</p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section>
        <Container>
          <Row>
             <Col md={5}>
               <div className='dest-left'>
                  <img src={images.Dest1.src} alt='dest1' />
               </div>
             </Col>
             <Col md={7}>
               <div className='dest-right'>
                <div className='d-title'><img src={images.Country79.src} />eSIM for Australia</div>
                <span className='usd-title'>USD 3.99</span>
                <p className='choose-plan'>Choose Your Plan</p>
                <div className='v-plan-outer'>
                  <div className="telecom-card1 selected">
                    <i className="fa-solid fa-circle-check"></i>
                    <ul>
                      <li>
                        <img alt="network" src={images.DataImg.src} className="me-2" />
                        1 GB
                      </li>
                      <li>
                        <img alt="network" src={images.ValidityImg.src} className="me-2" />
                        7 days
                      </li>
                      <li>
                        <img alt="network" src={images.PriceTag.src} className="me-2" />
                        <span className='usd-span'>USD 3.99</span>
                      </li>
                    </ul>
                    <p className='free-text'>Free</p>
                  </div>
                  <div className="telecom-card1">
                    <i className="fa-solid fa-circle-check"></i>
                    <ul>
                      <li>
                        <img alt="network" src={images.DataImg.src} className="me-2" />
                        1 GB
                      </li>
                      <li>
                        <img alt="network" src={images.ValidityImg.src} className="me-2" />
                        7 days
                      </li>
                      <li>
                        <img alt="network" src={images.PriceTag.src} className="me-2" />
                        <span className='usd-span'>USD 3.99</span>
                      </li>
                    </ul>
                    <p className='free-text'>Free</p>
                  </div>
                </div>
                <div className='v-plan-outer'>
                  <div className="telecom-card1">
                    <i className="fa-solid fa-circle-check"></i>
                    <ul>
                      <li>
                        <img alt="network" src={images.DataImg.src} className="me-2" />
                        1 GB
                      </li>
                      <li>
                        <img alt="network" src={images.ValidityImg.src} className="me-2" />
                        7 days
                      </li>
                      <li>
                        <img alt="network" src={images.PriceTag.src} className="me-2" />
                        <span className='usd-span'>USD 3.99</span>
                      </li>
                    </ul>
                    <p className='free-text'>Free</p>
                  </div>
                  <div className="telecom-card1">
                    <i className="fa-solid fa-circle-check"></i>
                    <ul>
                      <li>
                        <img alt="network" src={images.DataImg.src} className="me-2" />
                        1 GB
                      </li>
                      <li>
                        <img alt="network" src={images.ValidityImg.src} className="me-2" />
                        7 days
                      </li>
                      <li>
                        <img alt="network" src={images.PriceTag.src} className="me-2" />
                        <span className='usd-span'>USD 3.99</span>
                      </li>
                    </ul>
                    <p className='free-text'>Free</p>
                  </div>
                </div>
                <div className='v-plan-outer'>
                  <div className="telecom-card1">
                    <ul>
                      <li>
                        <img alt="network" src={images.DataImg.src} className="me-2" />
                        1 GB
                      </li>
                      <li>
                        <img alt="network" src={images.ValidityImg.src} className="me-2" />
                        7 days
                      </li>
                      <li>
                        <img alt="network" src={images.PriceTag.src} className="me-2" />
                        <span className='usd-span'>USD 3.99</span>
                      </li>
                    </ul>
                    <p className='free-text'>Free</p>
                  </div>
                  <div className="telecom-card1 selected unlimited-text">
                    <ul>
                      <li>
                        <img alt="network" src={images.DataImg.src} className="me-2" />
                        1 GB
                      </li>
                      <li>
                        <img alt="network" src={images.ValidityImg.src} className="me-2" />
                        7 days
                      </li>
                      <li>
                        <img alt="network" src={images.PriceTag.src} className="me-2" />
                        <span className='usd-span'>USD 3.99</span>
                      </li>
                    </ul>
                    <p className='free-text'>Unlimited</p>
                  </div>
                </div>
                <p className='choose-plan-p'><i className="fa-solid fa-circle-exclamation"></i> Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
                <div className='duration-choice'>
                   <span className='choice-span'>Choice of Duration</span>
                   <button><i className="fa-solid fa-minus"></i><span>1</span><i className="fa-solid fa-plus"></i></button>
                </div>

                <button className='checkout-btn'>Go to Checkout</button>
                <button className='checkout-btn esim-btn'>Check if your device supports eSIMs</button>
                <div className='key-feature'>
                   <div className="accordian-custom">
                      <Accordion defaultActiveKey="0">
                        <Accordion.Item eventKey="0">
                          <Accordion.Header>Key Features</Accordion.Header>
                          <Accordion.Body>
                            <Row className='mb-2'>
                              <Col md={4}>
                                <div className='key-feature-left'>
                                  <img src={images.Rightarrow.src} />Data Allowance:
                                </div>
                              </Col>
                              <Col md={8}>
                                <div className='key-feature-right'>
                                Choose from 1 GB, 5 GB, 10 GB, 25 GB, 50 GB, or Unlimited data plans.
                                </div>
                              </Col>
                            </Row>
                            <Row className='mb-2'>
                              <Col md={4}>
                                <div className='key-feature-left'>
                                  <img src={images.Rightarrow.src} />Validity Period:
                                </div>
                              </Col>
                              <Col md={8}>
                                <div className='key-feature-right'>
                                Offers flexible durations, from 5 days up to 30 days.
                                </div>
                              </Col>
                            </Row>
                            <Row className='mb-2'>
                              <Col md={4}>
                                <div className='key-feature-left'>
                                  <img src={images.Rightarrow.src} />SIM Type:
                                </div>
                              </Col>
                              <Col md={8}>
                                <div className='key-feature-right'>
                                Convenient eSIM for modern devices.
                                </div>
                              </Col>
                            </Row>
                            <Row className='mb-2'>
                              <Col md={4}>
                                <div className='key-feature-left'>
                                  <img src={images.Rightarrow.src} />Data Speed:
                                </div>
                              </Col>
                              <Col md={8}>
                                <div className='key-feature-right'>
                                Enjoy 4G/LTE speed for smooth browsing.  
                                </div>
                              </Col>
                            </Row>
                            <Row className='mb-2'>
                              <Col md={4}>
                                <div className='key-feature-left'>
                                  <img src={images.Rightarrow.src} />Tethering/Hotspot:
                                </div>
                              </Col>
                              <Col md={8}>
                                <div className='key-feature-right'>
                                Available on all plans.
                                </div>
                              </Col>
                            </Row>
                            <Row className='mb-2'>
                              <Col md={4}>
                                <div className='key-feature-left'>
                                  <img src={images.Rightarrow.src} />Coverage:
                                </div>
                              </Col>
                              <Col md={8}>
                                <div className='key-feature-right'>
                                Nationwide across South Africa.  
                                </div>
                              </Col>
                            </Row>
                            <Row className='mb-2'>
                              <Col md={4}>
                                <div className='key-feature-left'>
                                  <img src={images.Rightarrow.src} />Network Provider: 
                                </div>
                              </Col>
                              <Col md={8}>
                                <div className='key-feature-right'>
                                Powered by Vodacom for strong connectivity.  We strive to offer multiple carriers. When several are available, users are free to switch between them as they wish.
                                </div>
                              </Col>
                            </Row>
                            <Row className='mb-2'>
                              <Col md={4}>
                                <div className='key-feature-left'>
                                  <img src={images.Rightarrow.src} />Mobile Plan Type:
                                </div>
                              </Col>
                              <Col md={8}>
                                <div className='key-feature-right'>
                                Prepaid for hassle-free usage.  
                                </div>
                              </Col>
                            </Row>
                            <Row className='mb-2'>
                              <Col md={4}>
                                <div className='key-feature-left'>
                                  <img src={images.Rightarrow.src} />Mobile Number:
                                </div>
                              </Col>
                              <Col md={8}>
                                <div className='key-feature-right'>
                                Not available.  
                                </div>
                              </Col>
                            </Row>
                            <Row className='mb-2'>
                              <Col md={4}>
                                <div className='key-feature-left'>
                                  <img src={images.Rightarrow.src} />Plan Validity:
                                </div>
                              </Col>
                              <Col md={8}>
                                <div className='key-feature-right'>
                                Upon first connection with network
                                </div>
                              </Col>
                            </Row>
                            <Row className='mb-2'>
                              <Col md={4}>
                                <div className='key-feature-left'>
                                  <img src={images.Rightarrow.src} />Voice Calls:
                                </div>
                              </Col>
                              <Col md={8}>
                                <div className='key-feature-right'>
                                Users can utilize VOIP services such as WhatsApp, Viber, Skype, Google Meet, Zoom, or FaceTime.
                                </div>
                              </Col>
                            </Row>
                            <Row className='mb-2'>
                              <Col md={4}>
                                <div className='key-feature-left'>
                                  <img src={images.Rightarrow.src} />Delivery: 
                                </div>
                              </Col>
                              <Col md={8}>
                                <div className='key-feature-right'>
                                Instant eSIM delivery to your registered email.  
                                </div>
                              </Col>
                            </Row>
                            <Row className='mb-2'>
                              <Col md={4}>
                                <div className='key-feature-left'>
                                  <img src={images.Rightarrow.src} />Installation Process:
                                </div>
                              </Col>
                              <Col md={8}>
                                <div className='key-feature-right'>
                                Simply scan the QR code and follow the prompts on your phone.
                                </div>
                              </Col>
                            </Row>
                            <Row className='mb-2'>
                              <Col md={4}>
                                <div className='key-feature-left'>
                                  <img src={images.Rightarrow.src} />eSIM Activation: 
                                </div>
                              </Col>
                              <Col md={8}>
                                <div className='key-feature-right'>
                                Automatic activation after installation.  
                                </div>
                              </Col>
                            </Row>
                            <Row className='mb-2'>
                              <Col md={4}>
                                <div className='key-feature-left'>
                                  <img src={images.Rightarrow.src} />Compatibility:
                                </div>
                              </Col>
                              <Col md={8}>
                                <div className='key-feature-right'>
                                Works with all eSIM-compatible smartphones.  
                                </div>
                              </Col>
                            </Row>
                          </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item eventKey="1">
                          <Accordion.Header>Description</Accordion.Header>
                          <Accordion.Body>
                            abccccccccccccc
                          </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item eventKey="1">
                          <Accordion.Header>Technical Details</Accordion.Header>
                          <Accordion.Body>
                            abccccccccccccc
                          </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item eventKey="1">
                          <Accordion.Header>Additional Information</Accordion.Header>
                          <Accordion.Body>
                            abccccccccccccc
                          </Accordion.Body>
                        </Accordion.Item>
                      </Accordion>
                    </div>
                </div>
               </div>
             </Col>
          </Row>
        </Container>
      </section>
      
    <section className="section-space">
        <Container>
            <Row>
                <Col md={8} className="offset-md-2 col-sm-12">
                    <div className="main-title">Benefit of BazTel eSIM</div>
                    <p className="p-text mb-4">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.</p>
                </Col>
            </Row>
            <Row className='gy-4 benefit-row'>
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
                    <div className='about-div two'>
                        <img style={{ height: "auto" }} src={images.LocalRates.src} alt='about2' />
                        <div className='about-title1'>Local Rates</div>
                        <p>
                            Enjoy local rates and avoid exorbitant roaming fees. BazTel&apos;s eSIM allows you to connect to local networks at local prices, making it easier and more affordable to stay in touch with family, friends, and colleagues.
                        </p>
                    </div>
                </Col>
                <Col md={6}>
                    <div className='about-div three'>
                        <img style={{ width: "auto", height: "auto" }} src={images.InstantActivation.src} alt='about3' />
                        <div className='about-title1'>Instant Activation</div>
                        <p>
                            Activate your eSIM instantly through our user-friendly app. No more waiting for physical SIM cards to arrive or dealing with complicated activation processes.
                        </p>
                    </div>
                </Col>
                <Col md={6}>
                    <div className='about-div fourth'>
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

    <section className='partnership-card section-space why-baztel advantage-partnership-div'>
      <img className='aboutwave1' style={{ width: "auto", height: "auto" }} src={images.Aboutwave1.src} alt='aboutwave1' />
      <img className='aboutwave2' style={{ width: "auto", height: "auto" }} src={images.Aboutwave2.src} alt='aboutwave2' />
          <Container>
          <Row>
          <Col md={8} className="offset-md-2 col-sm-12 mb-4">
            <div className="main-title">Advantage of eSIM</div>
            <p className="p-text">It is a long established fact that a reader will be distracted</p>
          </Col>
        </Row>
        <Row>
          <Col md={4}>
            <div className='about-div'>
              <img style={{ width: "auto", height: "auto" }} src={images.GrowIcon.src} alt='about1' />
              <div className='about-title1'>consectetur adipis</div>
              <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit
Sed do eiusmod tempor incididunt ut labore.
              </p>
            </div>
          </Col>
          <Col md={4}>
            <div className='about-div'>
              <img style={{ height: "auto" }} src={images.Up1.src} alt='up1' />
              <div className='about-title1'>consectetur adipis</div>
              <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit
Sed do eiusmod tempor incididunt ut labore.
              </p>
            </div>
          </Col>
          <Col md={4}>
            <div className='about-div'>
              <img style={{ width: "auto", height: "auto" }} src={images.Up2.src} alt='up2' />
              <div className='about-title1'>consectetur adipis</div>
              <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit
Sed do eiusmod tempor incididunt ut labore.
              </p>
            </div>
          </Col>
        </Row>
          </Container>
    </section>

    <section className='partnership-card section-space pb-5'>
          <Container>
          <Row>
          <Col md={8} className="offset-md-2 col-sm-12 mb-4">
            <div className="main-title">How to Install BazTel eSIM in iPhone?</div>
            <p className="p-text">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.</p>
          </Col>
        </Row>
        <Row>
          <Col md={3}>
            <div className='phonediv'>
              <img src={images.Phn.src} alt='phn' />
              <div className='phone-title'>Open Settings</div>
              <p>
              Open settings and look for Mobile Services
              </p>
            </div>
          </Col>
          <Col md={3}>
            <div className='phonediv'>
              <img src={images.Phn.src} alt='phn' />
              <div className='phone-title'>Go to Mobile Service</div>
              <p>
              In mobile Services see Add eSIM
              </p>
            </div>
          </Col>
          <Col md={3}>
            <div className='phonediv'>
            <img src={images.Phn.src} alt='phn' />
              <div className='phone-title'>Setup Mobile Services</div>
              <p>
              In setup mobile service USE QR code
              </p>
            </div>
          </Col>
          <Col md={3}>
            <div className='phonediv'>
              <img src={images.Phn.src} alt='phn' />
              <div className='phone-title'>Open Photos</div>
              <p>
              Open photos and look scan QR code of the esim
              </p>
            </div>
          </Col>
        </Row>
          </Container>
    </section>

    <section className='partnership-card section-space why-baztel advantage-partnership-div'>
      <img className='aboutwave1' style={{ width: "auto", height: "auto" }} src={images.Aboutwave1.src} alt='aboutwave1' />
      <img className='aboutwave2' style={{ width: "auto", height: "auto" }} src={images.Aboutwave2.src} alt='aboutwave2' />
          <Container>
          <Row>
          <Col md={8} className="offset-md-2 col-sm-12 mb-4">
            <div className="main-title">How to Install BazTel eSIM in iPhone?</div>
            <p className="p-text">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.</p>
          </Col>
        </Row>
        <Row>
          <Col md={3}>
            <div className='phonediv'>
            <img src={images.Phn.src} alt='phn' />
              <div className='phone-title'>Open Settings</div>
              <p>
              Open settings and look for Mobile Services
              </p>
            </div>
          </Col>
          <Col md={3}>
            <div className='phonediv'>
            <img src={images.Phn.src} alt='phn' />
              <div className='phone-title'>Go to Mobile Service</div>
              <p>
              In mobile Services see Add eSIM
              </p>
            </div>
          </Col>
          <Col md={3}>
            <div className='phonediv'>
            <img src={images.Phn.src} alt='phn' />
              <div className='phone-title'>Setup Mobile Services</div>
              <p>
              In setup mobile service USE QR code
              </p>
            </div>
          </Col>
          <Col md={3}>
            <div className='phonediv'>
            <img src={images.Phn.src} alt='phn' />
              <div className='phone-title'>Open Photos</div>
              <p>
              Open photos and look scan QR code of the esim
              </p>
            </div>
          </Col>
        </Row>
          </Container>
    </section>

    <section className='partnership-card section-space esimsection-outer pb-4'>
    <img className='aboutwave1' style={{ width: "auto", height: "auto" }} src={images.Aboutwave1.src} alt='aboutwave1' />
      <div className='circle'></div>
      <Container>
        <Row>
          <Col md={8} className="offset-md-2 col-sm-12 mb-4">
            <div className="main-title">Why Choose an ESIM for Australia</div>
            <p className="p-text">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.</p>
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <div className='about-div esim1-div'>
              <div className='trip-title'>Your Trip to France Starts</div>
              <div className='sim-title'>with a Prepaid eSIM Card</div>
              <p className='sim-p'>
              Public Wi-Fi can be risky due to cyber threats. With our travel eSIM, customers get a secure network, allowing them to work and browse safely without compromising their data.
              </p>
            </div>
          </Col>
          <Col md={6}>
            <div className='esim-div mt-4'>
              <img src={images.Esim1.src} alt='esim1' />
            </div>
          </Col>
        </Row>
      </Container>
    </section>

    <section className='partnership-card section-space esimsection-outer second pb-5 pt-4'>
    <img className='aboutwave2' style={{ width: "auto", height: "auto" }} src={images.Aboutwave2.src} alt='aboutwave2' />
      <div className='circle'></div>
      <Container>
        <Row>
          <Col md={6}>
            <div className='esim-div'>
              <img src={images.Esim2.src} alt='esim2' />
            </div>
          </Col>
          <Col md={6}>
            <div className='about-div esim1-div mt-5'>
              <div className='trip-title'>Your Trip to France Starts</div>
              <div className='sim-title'>with a Prepaid eSIM Card</div>
              <p className='sim-p'>
              Public Wi-Fi can be risky due to cyber threats. With our travel eSIM, customers get a secure network, allowing them to work and browse safely without compromising their data.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>

    <section className='section-space choose-destination mt-0 faq-s'>
      <FaqSection pageType="home" />
    </section>
    </>
  );
}

export default Index;
