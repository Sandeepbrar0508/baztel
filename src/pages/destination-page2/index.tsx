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
              <div className='offer-section destination2'>
                <div className='offer-inner destination-offer-inner'>
                  <h2><img src={images.Offtext.src} alt='off-text' /> on your first buyyyy</h2>
                  <p>Promo Code: HR125SF35</p>
                </div>
                <img className='girl-img' src={images.Girlimg.src} alt='girl-img' />
              </div>
            </Col>
          </Row>

          <Row>
            <Col md={12}>
              <div className='lower-banner'>
                <img className='banner-bg' src={images.CanadaBanner.src} alt='bannerbg' />
                <img className='b-arc' src={images.Barc.src} alt='barc' />
                <div className='d-title'><img src={images.Country79.src} />eSIM for Australia</div>
                <span className='usd-title'>USD 3.99</span>
              </div>

              <div className='chooseplan-div'>
                <p className='choose-plan'>Choose Your Plan</p>
                <div className='v-plan-outer'>
                  <div className="telecom-card1 selected">
                    <i className="fa-solid fa-circle-check"></i>
                    <ul>
                      <li>
                      <label className="custom-radio-container">&nbsp;
                        <input type="radio" checked name="radio" />
                        <span className="checkmark"></span>
                      </label>
                      </li>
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
                      <label className="custom-radio-container">&nbsp;
                        <input type="radio" name="radio" />
                        <span className="checkmark"></span>
                      </label>
                      </li>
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
                      <label className="custom-radio-container">&nbsp;
                        <input type="radio" name="radio" />
                        <span className="checkmark"></span>
                      </label>
                      </li>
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
                      <label className="custom-radio-container">&nbsp;
                        <input type="radio" name="radio" />
                        <span className="checkmark"></span>
                      </label>
                      </li>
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
                      <label className="custom-radio-container">&nbsp;
                        <input type="radio" name="radio" />
                        <span className="checkmark"></span>
                      </label>
                      </li>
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
                      <label className="custom-radio-container">&nbsp;
                        <input type="radio" name="radio" />
                        <span className="checkmark"></span>
                      </label>
                      </li>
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
        </Container>
      </section>

      <section className='key-feature-div section-space'>
        <Container>
          <Row>
            <Col md={12}>
              {/* <Button className='freeSim-button'><img src={images.Dance.src} />How to Get your free eSIM</Button> */}
              <div className="tabs-custom">
                <Tabs
                  defaultActiveKey="Key Features"
                  id="uncontrolled-tab-example"
                  className="mb-3"
                >
                  <Tab eventKey="Key Features" title="Key Features">
                    <div className="mega-menu-ul-outer">
                      <ul className="mega-menu-ul destination-ul">
                        <p className='choose-plan key-feature-title'>Key Features</p>
                        <Row className='mb-3'>
                          <Col md={3}>
                            <div className='key-feature-left'>
                              <img src={images.Rightarrow.src} />Data Allowance:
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
                              <img src={images.Rightarrow.src} />Validity Period:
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
                              <img src={images.Rightarrow.src} />SIM Type:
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
                              <img src={images.Rightarrow.src} />Data Speed:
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
                              <img src={images.Rightarrow.src} />Tethering/Hotspot:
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
                              <img src={images.Rightarrow.src} />Coverage:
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
                              <img src={images.Rightarrow.src} />Network Provider: 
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
                              <img src={images.Rightarrow.src} />Mobile Plan Type:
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
                              <img src={images.Rightarrow.src} />Mobile Number:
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
                              <img src={images.Rightarrow.src} />Plan Validity:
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
                              <img src={images.Rightarrow.src} />Voice Calls:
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
                              <img src={images.Rightarrow.src} />Delivery: 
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
                              <img src={images.Rightarrow.src} />Installation Process:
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
                              <img src={images.Rightarrow.src} />eSIM Activation: 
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
                              <img src={images.Rightarrow.src} />Compatibility:
                            </div>
                          </Col>
                          <Col md={9}>
                            <div className='key-feature-right'>
                            Works with all eSIM-compatible smartphones.  
                            </div>
                          </Col>
                        </Row>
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
      
    <section className="section-space" style={{ position: 'relative' }}>
      <img className='aboutwave1' style={{ width: "auto", height: "auto", top: '35%' }} src={images.Aboutwave1.src} alt='aboutwave1' />
      <img className='aboutwave2' style={{ width: "auto", height: "auto", bottom: '10%' }} src={images.Aboutwave2.src} alt='aboutwave2' />
          <Container>
          <Row>
          <Col md={8} className="offset-md-2 col-sm-12 mb-4">
            <div className="main-title">Benefit of BazTel eSIM</div>
            <p className="p-text">It is a long established fact that a reader will be distracted</p>
          </Col>
        </Row>
        <Row>
          <Col md={5}>
            <img className='why-choose-us-img' src={images.Whychooseus.src} alt='whychooseus' />
          </Col>
          <Col md={7}>
            <Row>
              <Col md={6}>
                <div className='about-div b-div'>
                  <img src={images.Bd1.src} alt='bd1' />
                  <div className='about-title1'>Instant Activation</div>
                  <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit
    Sed do eiusmod tempor incididunt ut labore.
                  </p>
                </div>
              </Col>
              <Col md={6}>
                <div className='about-div b-div'>
                  <img src={images.Bd2.src} alt='bd2' />
                  <div className='about-title1'>Wifi Hotspot</div>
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
                  <img src={images.Bd3.src} alt='bd3' />
                  <div className='about-title1'>Top-up Availability</div>
                  <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit
    Sed do eiusmod tempor incididunt ut labore.
                  </p>
                </div>
              </Col>
              <Col md={6}>
                <div className='about-div b-div'>
                  <img src={images.Bd4.src} alt='bd4' />
                  <div className='about-title1'>24x7 Customer Support</div>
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

    <section className='partnership-card section-space why-baztel advantage-partnership-div advantage-partnership-div1'>
      <Container>
        <Row>
          <Col md={8} className="offset-md-2 col-sm-12 mb-4">
            <div className="main-title">Advantage of eSIM</div>
            <p className="p-text">It is a long established fact that a reader will be distracted</p>
          </Col>
        </Row>
        <Row>
          <Col md={12} className='advantage-row'>
            <div className='about-div up-div'>
              <div className='dotted-div'></div>
              <div>
              <img src={images.Upicon.src} alt='upicon' />
              <div className='about-title1'>consectetur adipis</div>
              <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit
Sed do eiusmod tempor incididunt ut labore.
              </p>
              </div>
            </div>
            <div className='about-div up-div'>
              <div className='dotted-div'></div>
              <div>
              <img src={images.Upicon.src} alt='upicon' />
              <div className='about-title1'>consectetur adipis</div>
              <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit
Sed do eiusmod tempor incididunt ut labore.
              </p>
              </div>
            </div>
            <div className='about-div up-div'>
              <div className='dotted-div'></div>
              <div>
              <img src={images.Upicon.src} alt='upicon' />
              <div className='about-title1'>consectetur adipis</div>
              <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit
Sed do eiusmod tempor incididunt ut labore.
              </p>
              </div>
            </div>
          </Col>
        </Row>
          </Container>
    </section>

    <section className='partnership-card section-space pb-5' style={{ position: 'relative' }}>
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
          <Col md={6}>
            <div className='phonediv'>
              <img src={images.Circlephn.src} alt='circlephn' />
              <div className='phone-title'>Open Settings</div>
              <p>
              Open settings and look for Mobile Services
              </p>
            </div>
          </Col>
          <Col md={6}>
            <div className='phonediv'>
              <img src={images.Circlephn.src} alt='circlephn' />
              <div className='phone-title'>Go to Mobile Service</div>
              <p>
              In mobile Services see Add eSIM
              </p>
            </div>
          </Col>
          <Col md={6}>
            <div className='phonediv'>
              <img src={images.Circlephn.src} alt='circlephn' />
              <div className='phone-title'>Setup Mobile Services</div>
              <p>
              In setup mobile service USE QR code
              </p>
            </div>
          </Col>
          <Col md={6}>
            <div className='phonediv'>
              <img src={images.Circlephn.src} alt='circlephn' />
              <div className='phone-title'>Open Photos</div>
              <p>
              Open photos and look scan QR code of the esim
              </p>
            </div>
          </Col>
        </Row>
          </Container>
    </section>

    <section className='partnership-card section-space advantage-partnership-div install-baztel-section pb-5'>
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
            <div className='phonediv mt-5'>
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
            <div className='phonediv mt-5'>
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

    <section className='section-space choose-destination mt-0 faq-s'>
      <FaqSection pageType="home" />
    </section>
    </>
  );
}

export default Index;
