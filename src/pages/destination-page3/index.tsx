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
      <section className='destination-banner mt-0'>
        <img className='dest-c-banner' src={images.CanadaBanner.src} alt='banner' />
        <Container>
          {/* <Row>
            <Col md={12}>
              <div className='offer-section destination2'>
                <div className='offer-inner destination-offer-inner'>
                  <h2><img src={images.Offtext.src} alt='off-text' /> on your first buyyyy</h2>
                  <p>Promo Code: HR125SF35</p>
                </div>
                <img className='girl-img' src={images.Girlimg.src} alt='girl-img' />
              </div>
            </Col>
          </Row> */}

          <Row>
            <Col md={12}>
              <div className='chooseplan-div esim-canada-div'>
                <div className='d-title'><img src={images.Country79.src} />eSIM for Australia</div>
                <p className='banner-p-text'>Get an eSIM card for Turkey and enjoy reliable and affordable internet access on your trip.</p>
                <p className='choose-plan'>Choose Your Plan</p>
                <div className='v-plan-outer destination-c-plan five-destinations'>
                  <div className="telecom-card1 selected">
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
                <div className='d-flex choice-flex'>
                <div className='duration-choice'>
                   <span className='choice-span'>Choice of Duration</span>
                   <button><i className="fa-solid fa-minus"></i><span>1</span><i className="fa-solid fa-plus"></i></button>
                </div>
                <button className='checkout-btn'>Go to Checkout</button>
                <button className='checkout-btn esim-btn'>Check if your device supports eSIMs</button>
                </div>
              </div>
            </Col>
          </Row>

          <Row className='mt-5'>
            <Col md={12}>
              <div className="tabs-custom destination-three-tabs">
                <Tabs
                  defaultActiveKey="Key Features"
                  id="uncontrolled-tab-example"
                >
                  <Tab eventKey="Key Features" title="Key Features">
                    <div className="mega-menu-ul-outer">
                      <ul className="mega-menu-ul destination-ul">
                        <p className='choose-plan key-feature-title'>Key Features</p>
                        <div className='k-feature-div-overflow'>
                          <Row className='mb-3'>
                            <Col md={3}>
                              <div className='key-feature-left'>
                                <i className="fa-solid fa-arrow-right-long long-arrow"></i>Data Allowance:
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className='key-feature-right'>
                              Choose from 1 GB, 5 GB, 10 GB, 25 GB, 50 GB, or Unlimited data plans.
                              </div>
                            </Col>
                          </Row>
                          <Row className='mb-3'>
                            <Col md={3}>
                              <div className='key-feature-left'>
                                <i className="fa-solid fa-arrow-right-long long-arrow"></i>Validity Period:
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className='key-feature-right'>
                              Offers flexible durations, from 5 days up to 30 days.
                              </div>
                            </Col>
                          </Row>
                          <Row className='mb-3'>
                            <Col md={3}>
                              <div className='key-feature-left'>
                                <i className="fa-solid fa-arrow-right-long long-arrow"></i>SIM Type:
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className='key-feature-right'>
                              Convenient eSIM for modern devices.
                              </div>
                            </Col>
                          </Row>
                          <Row className='mb-3'>
                            <Col md={3}>
                              <div className='key-feature-left'>
                                <i className="fa-solid fa-arrow-right-long long-arrow"></i>Data Speed:
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className='key-feature-right'>
                              Enjoy 4G/LTE speed for smooth browsing.  
                              </div>
                            </Col>
                          </Row>
                          <Row className='mb-3'>
                            <Col md={3}>
                              <div className='key-feature-left'>
                                <i className="fa-solid fa-arrow-right-long long-arrow"></i>Tethering/Hotspot:
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className='key-feature-right'>
                              Available on all plans.
                              </div>
                            </Col>
                          </Row>
                          <Row className='mb-3'>
                            <Col md={3}>
                              <div className='key-feature-left'>
                                <i className="fa-solid fa-arrow-right-long long-arrow"></i>Coverage:
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className='key-feature-right'>
                              Nationwide across South Africa.  
                              </div>
                            </Col>
                          </Row>
                          <Row className='mb-3'>
                            <Col md={3}>
                              <div className='key-feature-left'>
                                <i className="fa-solid fa-arrow-right-long long-arrow"></i>Network Provider: 
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className='key-feature-right'>
                              Powered by Vodacom for strong connectivity.  We strive to offer multiple carriers. When several are available, users are free to switch between them as they wish.
                              </div>
                            </Col>
                          </Row>
                          <Row className='mb-3'>
                            <Col md={3}>
                              <div className='key-feature-left'>
                                <i className="fa-solid fa-arrow-right-long long-arrow"></i>Mobile Plan Type:
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className='key-feature-right'>
                              Prepaid for hassle-free usage.  
                              </div>
                            </Col>
                          </Row>
                          <Row className='mb-3'>
                            <Col md={3}>
                              <div className='key-feature-left'>
                                <i className="fa-solid fa-arrow-right-long long-arrow"></i>Mobile Number:
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className='key-feature-right'>
                              Not available.  
                              </div>
                            </Col>
                          </Row>
                          <Row className='mb-3'>
                            <Col md={3}>
                              <div className='key-feature-left'>
                                <i className="fa-solid fa-arrow-right-long long-arrow"></i>Plan Validity:
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className='key-feature-right'>
                              Upon first connection with network
                              </div>
                            </Col>
                          </Row>
                          <Row className='mb-3'>
                            <Col md={3}>
                              <div className='key-feature-left'>
                                <i className="fa-solid fa-arrow-right-long long-arrow"></i>Voice Calls:
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className='key-feature-right'>
                              Users can utilize VOIP services such as WhatsApp, Viber, Skype, Google Meet, Zoom, or FaceTime.
                              </div>
                            </Col>
                          </Row>
                          <Row className='mb-3'>
                            <Col md={3}>
                              <div className='key-feature-left'>
                                <i className="fa-solid fa-arrow-right-long long-arrow"></i>Delivery: 
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className='key-feature-right'>
                              Instant eSIM delivery to your registered email.  
                              </div>
                            </Col>
                          </Row>
                          <Row className='mb-3'>
                            <Col md={3}>
                              <div className='key-feature-left'>
                                <i className="fa-solid fa-arrow-right-long long-arrow"></i>Installation Process:
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className='key-feature-right'>
                              Simply scan the QR code and follow the prompts on your phone.
                              </div>
                            </Col>
                          </Row>
                          <Row className='mb-3'>
                            <Col md={3}>
                              <div className='key-feature-left'>
                                <i className="fa-solid fa-arrow-right-long long-arrow"></i>eSIM Activation: 
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className='key-feature-right'>
                              Automatic activation after installation.  
                              </div>
                            </Col>
                          </Row>
                          <Row className='mb-3'>
                            <Col md={3}>
                              <div className='key-feature-left'>
                                <i className="fa-solid fa-arrow-right-long long-arrow"></i>Compatibility:
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className='key-feature-right'>
                              Works with all eSIM-compatible smartphones.  
                              </div>
                            </Col>
                          </Row>
                        </div>
                      </ul>
                    </div>
                  </Tab>
  
                  <Tab eventKey="Description" title="Description">
                    <Row>
                      Description
                    </Row>
                  </Tab>
  
                  <Tab eventKey="Technical Details" title="Technical Details">
                    <Row>
                      Technical Details
                    </Row>
                  </Tab>

                  <Tab eventKey="Additional Information" title="Additional Information">
                    <Row>
                      Additional Information
                    </Row>
                  </Tab>
                </Tabs>
              </div>
            </Col>
          </Row>
        </Container>
      </section>


      <section className='partnership-card section-space why-baztel advantage-partnership-div advantage2-div mt-5 pb-0'>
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


    <section className='section-space off-banner-section'>
       <Container>
          <Row>
             <Col md={12}>
                <img src={images.Offbanner.src} alt='offbanner' />
             </Col>
          </Row>
       </Container>
    </section>

    <section className="section-space" style={{ position: 'relative' }}>
      <Container>
              <Row>
              <Col md={8} className="offset-md-2 col-sm-12 mb-4">
                <div className="main-title">Benefit of BazTel eSIM</div>
                <p className="p-text">It is a long established fact that a reader will be distracted</p>
              </Col>
            </Row>
            <Row className="baztel-bg-section">
              <Col md={12}>
                <Row>
                  <Col md={6}>
                    <div className='about-div b-div mb-5'>
                      <div className='baztel-bg-div'>
                        <img src={images.Bd1.src} alt='bd1' />
                        <div className='about-title1'>Instant Activation</div>
                      </div>
                      <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
        Sed do eiusmod tempor incididunt ut labore.
                      </p>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className='about-div b-div margin-left-auto mb-5'>
                      <div className='baztel-bg-div'>
                        <img src={images.Bd2.src} alt='bd2' />
                        <div className='about-title1'>Wifi Hotspot</div>
                      </div>
                      <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
        Sed do eiusmod tempor incididunt ut labore.
                      </p>
                    </div>
                  </Col>
                </Row>
                <Row>
                  <Col md={6}>
                    <div className='about-div b-div'>
                      <div className='baztel-bg-div'>
                        <img src={images.Bd3.src} alt='bd3' />
                        <div className='about-title1'>Top-up Availability</div>
                      </div>
                      <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
        Sed do eiusmod tempor incididunt ut labore.
                      </p>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className='about-div b-div margin-left-auto'>
                      <div className='baztel-bg-div'>
                        <img src={images.Bd4.src} alt='bd4' />
                        <div className='about-title1'>24x7 Customer Support</div>
                      </div>
                      <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
        Sed do eiusmod tempor incididunt ut labore.
                      </p>
                    </div>
                  </Col>
                </Row>
              </Col>
            </Row>
       </Container>
    </section>

    <section className='partnership-card section-space pb-5 pt-0' style={{ position: 'relative' }}>
      <Container className='install-baztel-container'>
          <Row>
          <Col md={8} className="offset-md-2 col-sm-12 mb-4">
            <div className="main-title">How to Install BazTel eSIM in iPhone?</div>
            <p className="p-text">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.</p>
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <div className='phonediv'>
              <img style={{ width: 'auto' }} src={images.Phnc.src} alt='Phnc' />
              <div className='phone-title'>Open Settings</div>
              <p>
              Open settings and look for Mobile Services
              </p>
            </div>
          </Col>
          <Col md={6}>
            <div className='phonediv'>
              <img style={{ width: 'auto' }} src={images.Phnc.src} alt='Phnc' />
              <div className='phone-title'>Go to Mobile Service</div>
              <p>
              In mobile Services see Add eSIM
              </p>
            </div>
          </Col>
          <Col md={6}>
            <div className='phonediv'>
              <img style={{ width: 'auto' }} src={images.Phnc.src} alt='Phnc' />
              <div className='phone-title'>Setup Mobile Services</div>
              <p>
              In setup mobile service USE QR code
              </p>
            </div>
          </Col>
          <Col md={6}>
            <div className='phonediv'>
              <img style={{ width: 'auto' }} src={images.Phnc.src} alt='Phnc' />
              <div className='phone-title'>Open Photos</div>
              <p>
              Open photos and look scan QR code of the esim
              </p>
            </div>
          </Col>
        </Row>
          </Container>
    </section>

    <section className='partnership-card section-space advantage-partnership-div pb-5'>
          <Container>
          <Row>
          <Col md={8} className="offset-md-2 col-sm-12 mb-4">
            <div className="main-title">How to Install BazTel eSIM in Android?</div>
            <p className="p-text">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.</p>
          </Col>
        </Row>
        <Row>
          <Col md={3}>
            <div className='phonediv'>
            <img src={images.Phn.src} alt='phn' />
              <div className='phone-title'>Open Settings</div>
              <p style={{ color: '#313131' }}>
              Open settings and look for Mobile Services
              </p>
            </div>
          </Col>
          <Col md={3}>
            <div className='phonediv mt-5'>
            <img src={images.Phn.src} alt='phn' />
              <div className='phone-title'>Go to Mobile Service</div>
              <p style={{ color: '#313131' }}>
              In mobile Services see Add eSIM
              </p>
            </div>
          </Col>
          <Col md={3}>
            <div className='phonediv'>
            <img src={images.Phn.src} alt='phn' />
              <div className='phone-title'>Setup Mobile Services</div>
              <p style={{ color: '#313131' }}>
              In setup mobile service USE QR code
              </p>
            </div>
          </Col>
          <Col md={3}>
            <div className='phonediv mt-5'>
            <img src={images.Phn.src} alt='phn' />
              <div className='phone-title'>Open Photos</div>
              <p style={{ color: '#313131' }}>
              Open photos and look scan QR code of the esim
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
