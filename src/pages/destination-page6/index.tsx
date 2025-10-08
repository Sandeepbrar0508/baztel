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
      <section className='destination-banner m-0 bannersix pt-4' style={{backgroundImage:`url(${images.Bannersixbg.src})`, paddingBottom: '70px', position: 'relative'}}>
        <Container className='custon-container'>
          <Row className='align-items-flexstart'>
            <Col md={6} style={{ position: 'relative' }}>
              <div className='d-title text-white'><img src={images.Country79.src} />eSIM for Australia</div>
              {/* <span className='usd-title'>USD 3.99</span> */}
              <div className='chooseplan-div'>
                <p className='choose-plan text-white'>Choose Your Plan</p>
                <div className='v-plan-outer'>
                  <Row>
                    <Col md={4}>
                      <div className="telecom-card1 bg-white border-0 selected">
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
                    </Col>
                    <Col md={4}>
                       <div className="telecom-card1 border-0 bg-white">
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
                      </div>
                    </Col>
                    <Col md={4}>
                      <div className="telecom-card1 bg-white border-0">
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
                      </div>
                    </Col>
                    <Col md={4}>
                      <div className="telecom-card1 bg-white border-0">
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
                      </div>
                    </Col>
                    <Col md={4}>
                      <div className="telecom-card1 bg-white border-0">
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
                      </div>
                    </Col>
                    <Col md={4}>
                      <div className="telecom-card1 bg-white border-0 selected unlimited-text">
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
                        <p className='free-text text-white'>Unlimited</p>
                      </div>
                    </Col>
                  </Row>
                </div>
                <p className='choose-plan-p bg-none text-white'><i className="fa-solid fa-circle-exclamation"></i> Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
                <div className='d-flex choice-flex'>
                <div className='duration-choice destsix-quantity'>
                   <span className='choice-span text-white'>Choice of Duration</span>
                   <button><i className="fa-solid fa-minus"></i><span>1</span><i className="fa-solid fa-plus"></i></button>
                </div>
                <button className='checkout-btn border-white'>Go to Checkout</button>
                </div>
                <button className='checkout-btn esim-btn mt-4 color-blue'>Check if your device supports eSIMs</button>
              </div>
            </Col>
            <Col md={6}>
              <div className='dest-img-outer' style={{ position: 'relative', overflow: 'hidden', zIndex: '9', width: '100%', height: '713px' }}>
              <Image
                src={images.Dest6.src} // path to image in public folder
                alt="dest6"
                fill // makes the image fill its parent container
                style={{ objectFit: 'cover' }}
                className='transparent-border'
              />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className='key-feature-div section-space mt-0'>
        <Container>
          <Row>
            <Col md={12}>
              <div className="tabs-custom box-shadow">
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

      <section className='section-space offer1-section pt-5' style={{ position: 'relative', backgroundSize: 'cover', backgroundImage:`url(${images.Advbg.src})` }}>
            <div className='container'>
              <Row>
                <Col md={7}>
                  <div className="main-title text-left">Advantage of eSIM</div>
                  <p className="p-text text-left mb-5">It is a long established fact that a reader will be distracted</p>
                  <div className='about-div shadow d-flex items-flex-start mb-4'>
                    <img style={{ width: "auto", height: "auto" }} src={images.GrowIcon.src} alt='about1' />
                    <div>
                    <div className='about-title1 m-0'>consectetur adipis</div>
                    <p className='mt-2'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
      Sed do eiusmod tempor incididunt ut labore.
                    </p>
                    </div>
                  </div>
                  <div className='about-div shadow d-flex items-flex-start mb-4'>
                    <img style={{ height: "auto" }} src={images.Up1.src} alt='up1' />
                    <div>
                    <div className='about-title1 m-0'>consectetur adipis</div>
                    <p className='mt-2'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
      Sed do eiusmod tempor incididunt ut labore.
                    </p>
                    </div>
                  </div>
                  <div className='about-div shadow d-flex items-flex-start'>
                    <img style={{ height: "auto" }} src={images.Up2.src} alt='up2' />
                    <div>
                    <div className='about-title1 m-0'>consectetur adipis</div>
                    <p className='mt-2'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit
      Sed do eiusmod tempor incididunt ut labore.
                    </p>
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
      </section>

      <section className='section-space offer1-section p-0 mt-5'>
          <Container>
            <Row>
              <div className='col-md-12'>
                  <div className='offerfour-section' style={{ position: 'relative' }}>
                    <div className='off-section'>
                    <h4 className='m-0'>on your first buy</h4>
                    <h2 className='color-yellow m-0'><span className="five-text m-0">5</span> <span className="percentage-sign">%</span> <span className="off-text-outline">off</span></h2>
                    <p>Promo Code: SAVE5</p>
                    </div>
                    <img className='img-fluid' src={images.Offer6.src} alt='offer6' />
                  </div>
              </div>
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
            <img className='why-choose-us-img' src={images.Benefit6.src} alt='benefit6' />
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

    <section className='partnership-card section-space advantage-partnership-div install-baztel-section pb-5 pt-0 clip-path-outer'>
      <Container>
        <Row>
          <Col md={8} className="offset-md-2 col-sm-12 mb-4">
            <div className="main-title text-dark">How to Install BazTel eSIM in iPhone?</div>
            <p className="p-text text-dark">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.</p>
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

    <section className='partnership-card section-space advantage-partnership-div install-baztel-section pb-5 pt-0 after-bg'>
      <Container>
        <Row>
          <Col md={8} className="offset-md-2 col-sm-12 mb-4">
            <div className="main-title text-dark">How to Install BazTel eSIM in Android?</div>
            <p className="p-text text-dark">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.</p>
          </Col>
        </Row>
        <Row>
          <Col md={3}>
            <div className='phonediv'>
            <img src={images.android1.src} alt='android1' />
              <div className='phone-title text-white'>Open Settings</div>
              <p className='text-white'>
              Open settings and look for Mobile Services
              </p>
            </div>
          </Col>
          <Col md={3}>
            <div className='phonediv'>
            <img src={images.android2.src} alt='android2' />
              <div className='phone-title text-white'>Go to Mobile Service</div>
              <p className='text-white'>
              In mobile Services see Add eSIM
              </p>
            </div>
          </Col>
          <Col md={3}>
            <div className='phonediv'>
            <img src={images.android3.src} alt='android3' />
              <div className='phone-title text-white'>Setup Mobile Services</div>
              <p className='text-white'>
              In setup mobile service USE QR code
              </p>
            </div>
          </Col>
          <Col md={3}>
            <div className='phonediv'>
            <img src={images.android4.src} alt='android4' />
              <div className='phone-title text-white'>Open Photos</div>
              <p className='text-white'>
              Open photos and look scan QR code of the esim
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>

    <section className='partnership-card section-space advantage-partnership-div pb-custom why-choose-b' style={{ position: 'relative' }}>
      <Container>
        <Row>
          <Col md={12}>
            <div className="main-title">Why Choose an ESIM for CzechRepublic</div>
            <p className="p-text">It is a long established fact that a reader will be distracted</p>
          </Col>
        </Row>
        <Row>
          <Col md={12}>
          <div className='why-choose-esim-div destfive reverse-row why-esim-choose mt-5 d-flex align-items-center esimdesc-six'>
            <div className="circle"></div>
            <div className='about-div esim1-div'>
              <div className='trip-title'>Your Trip to France Starts</div>
              <div className='sim-title'>with a Prepaid eSIM Card</div>
              <p className='sim-p'>
              Public Wi-Fi can be risky due to cyber threats. With our travel eSIM, customers get a secure network, allowing them to work and browse safely without compromising their data.
              </p>
            </div>
            <div className='esim-div'>
              <img src={images.Esimd61.src} alt='esimd61' />
            </div>
          </div>
          </Col>
        </Row>
        <Row className='mt-5'>
          <Col md={12} className='mt-5'>
          <div className='why-choose-esim-div destfive mt-5 d-flex align-items-center esimdesc-six esimdesc-six-reverse'>
            <div className="circle"></div>
            <div className='esim-div'>
              <img src={images.Esimd62.src} alt='esimd62' />
            </div>
            <div className='about-div esim1-div'>
              <div className='trip-title'>Your Trip to France Starts</div>
              <div className='sim-title'>with a Prepaid eSIM Card</div>
              <p className='sim-p'>
              Public Wi-Fi can be risky due to cyber threats. With our travel eSIM, customers get a secure network, allowing them to work and browse safely without compromising their data.
              </p>
            </div>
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
