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

const Destination5 = (props:any) => {
  return (
    <>
      <section className='destination-banner mt-0' style={{ position: 'relative' }}>
        <div className='relative banner-img-outer overflow-hidden'>
         <img className='dest-c-banner destination-four-banner' src={images.Banner5.src} alt='banner' />
        </div>
        <Container>
          <Row>
            <Col md={12}>
              <div className='chooseplan-div esim-canada-div mt-0 border-none mt-[-200px] p-4'>
                <div className='d-flex justify-content-between items-center mb-3'>
                    <div className='d-title m-0'><img src={images.Country79.src} /> eSIM for CzechRepublic</div>
                    <span className="usd-title m-0">USD 3.99</span>
                </div>
                <p className='choose-plan text-left'>Choose Your Plan</p>
                <div className='v-plan-outer items-center'>
                  <div className="telecom-card1 selected p-2">
                    <ul className='d-flex justify-content-between'>
                      <li className='m-0'>
                        <img alt="network" src={images.DataImg.src} className="me-2" />
                        1 GB
                      </li>
                      <li className='m-0'>
                        <img alt="network" src={images.ValidityImg.src} className="me-2" />
                        7 days
                      </li>
                      <li className='m-0'>
                        <img alt="network" src={images.PriceTag.src} className="me-2" />
                        <span className='usd-span'>USD 3.99</span>
                      </li>
                    </ul>
                    <p className='free-text'>Free</p>
                  </div>
                  <div className="telecom-card1 p-2">
                    <ul className='d-flex justify-content-between'>
                      <li className='m-0'>
                        <img alt="network" src={images.DataImg.src} className="me-2" />
                        1 GB
                      </li>
                      <li className='m-0'>
                        <img alt="network" src={images.ValidityImg.src} className="me-2" />
                        7 days
                      </li>
                      <li className='m-0'>
                        <img alt="network" src={images.PriceTag.src} className="me-2" />
                        <span className='usd-span'>USD 3.99</span>
                      </li>
                    </ul>
                  </div>
                  <div className="telecom-card1 p-2">
                    <ul className='d-flex justify-content-between'>
                      <li className='m-0'>
                        <img alt="network" src={images.DataImg.src} className="me-2" />
                        1 GB
                      </li>
                      <li className='m-0'>
                        <img alt="network" src={images.ValidityImg.src} className="me-2" />
                        7 days
                      </li>
                      <li className='m-0'>
                        <img alt="network" src={images.PriceTag.src} className="me-2" />
                        <span className='usd-span'>USD 3.99</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className='v-plan-outer items-center'>
                  <div className="telecom-card1 p-2">
                    <ul className='d-flex justify-content-between'>
                      <li className='m-0'>
                        <img alt="network" src={images.DataImg.src} className="me-2" />
                        1 GB
                      </li>
                      <li className='m-0'>
                        <img alt="network" src={images.ValidityImg.src} className="me-2" />
                        7 days
                      </li>
                      <li className='m-0'>
                        <img alt="network" src={images.PriceTag.src} className="me-2" />
                        <span className='usd-span'>USD 3.99</span>
                      </li>
                    </ul>
                  </div>
                  <div className="telecom-card1 p-2">
                    <ul className='d-flex justify-content-between'>
                      <li className='m-0'>
                        <img alt="network" src={images.DataImg.src} className="me-2" />
                        1 GB
                      </li>
                      <li className='m-0'>
                        <img alt="network" src={images.ValidityImg.src} className="me-2" />
                        7 days
                      </li>
                      <li className='m-0'>
                        <img alt="network" src={images.PriceTag.src} className="me-2" />
                        <span className='usd-span'>USD 3.99</span>
                      </li>
                    </ul>
                  </div>
                  <div className="telecom-card1 p-2">
                    <ul className='d-flex justify-content-between'>
                      <li className='m-0'>
                        <img alt="network" src={images.DataImg.src} className="me-2" />
                        1 GB
                      </li>
                      <li className='m-0'>
                        <img alt="network" src={images.ValidityImg.src} className="me-2" />
                        7 days
                      </li>
                      <li className='m-0'>
                        <img alt="network" src={images.PriceTag.src} className="me-2" />
                        <span className='usd-span'>USD 3.99</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <p className='choose-plan-p text-left'><i className="fa-solid fa-circle-exclamation"></i> Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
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

      <section className='relative mt-5 pt-5 pb-5 key-feature-outer'>
        {/* <img className='img-fluid' src={images.Featurebg.src} alt='feature-bg' /> */}
        <Container>
          <Row>
            <Col md={12}>
              <div className="tabs-custom destination-three-tabs destination-five-tabs mt-5">
                <Tabs
                  defaultActiveKey="Key Features"
                  id="uncontrolled-tab-example"
                >
                  <Tab eventKey="Key Features" title="Key Features">
                    <div className="mega-menu-ul-outer">
                      <ul className="mega-menu-ul destination-ul">
                        <p className='choose-plan key-feature-title m-0'>Key Features</p>
                        <div className='k-feature-div-overflow'>
                          <Row className="mb-2">
                            <Col md={4}>
                              <div className="key-feature-left align-items-start text-break">
                                <img src={images.Rightarrow.src} alt="arrow" /> Data Allowance:
                              </div>
                            </Col>
                            <Col md={8}>
                              <div className="key-feature-right">Choose from 1 GB, 5 GB, 10 GB, 25 GB, 50 GB, or Unlimited data plans.</div>
                            </Col>
                          </Row>
                        </div>
                      </ul>
                    </div>
                  </Tab>
  
                  <Tab eventKey="Description" title="Description">
                    <Row>
                      <div className='k-feature-div-overflow text-dark'>
                      Description
                      </div>
                    </Row>
                  </Tab>
  
                  <Tab eventKey="Technical Details" title="Technical Details">
                    <Row>
                      <div className='k-feature-div-overflow text-dark'>
                      Technical Details
                      </div>
                    </Row>
                  </Tab>

                  <Tab eventKey="Additional Information" title="Additional Information">
                    <Row>
                      <div className='k-feature-div-overflow text-dark'>
                      Additional Information
                      </div>
                    </Row>
                  </Tab>
                </Tabs>
              </div>
            </Col>
          </Row>
        </Container>
      </section>


      <section className='section-space offer1-section pt-5' style={{ position: 'relative' }}>
        <img className='aboutwave1' style={{ width: "auto", height: "auto" }} src={images.Aboutwave1.src} alt='aboutwave1' />
        <img className='aboutwave2' style={{ width: "auto", height: "auto" }} src={images.Aboutwave2.src} alt='aboutwave2' />
       <div className='container'>
          <Row>
            <Col md={8} className="offset-md-2 col-sm-12 mb-4">
              <div className="main-title">Advantage of eSIM</div>
              <p className="p-text">It is a long established fact that a reader will be distracted</p>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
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
              <div className='about-div shadow d-flex items-flex-start'>
                <img style={{ height: "auto" }} src={images.Up1.src} alt='up1' />
                <div>
                <div className='about-title1 m-0'>consectetur adipis</div>
                <p className='mt-2'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit
  Sed do eiusmod tempor incididunt ut labore.
                </p>
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div className='about-div shadow'>
                <img style={{ width: "auto", height: "auto" }} src={images.Up2.src} alt='up2' />
                <div className='about-title1 mb-0'>consectetur adipis</div>
                <p className='mt-2'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit
  Sed do eiusmod tempor incididunt ut labore.Lorem ipsum dolor sit amet, consectetur adipiscing elit
  Sed do eiusmod tempor incididunt ut labore.
                </p>
              </div>
            </Col>
          </Row>
       </div>
    </section>

    
    <section className='section-space offer1-section p-0'>
       <div className='container-fluid'>
          <Row>
            <div className='col-md-12'>
               <div className='offerfour-section' style={{ position: 'relative' }}>
                 <div className='off-section'>
                  <h4>on your first buy</h4>
                  <h1>5% off</h1>
                  <p>Promo Code: SAVE5</p>
                 </div>
                 <img className='img-fluid' src={images.Offer5.src} alt='offer5' />
               </div>
            </div>
          </Row>
       </div>
    </section>
    

    <section className="section-space benefit-bg-image" style={{ position: 'relative' }}>
      <img className='absolute b-wave' src={images.Bwave.src} alt='bwave' />
      <Container>
            <Row>
              <Col md={6}>
                <div className="main-title text-left">Benefit of BazTel eSIM</div>
                <p className="p-text text-left">It is a long established fact that a reader will be distracted</p>
                <Row>
                  <Col md={6}>
                    <div className='about-div b-div purple mt-1'>
                      <img src={images.Bd1.src} alt='bd1' />
                      <div className='about-title1'>Instant Activation</div>
                      <p className='mt-0'>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
        Sed do eiusmod tempor incididunt ut labore.
                      </p>
                    </div>
                    <div className='about-div b-div green'>
                      <img src={images.Bd3.src} alt='bd3' />
                      <div className='about-title1'>Top-up Availability</div>
                      <p className='mt-0'>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
        Sed do eiusmod tempor incididunt ut labore.
                      </p>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className='about-div b-div blue mt-5'>
                      <img src={images.Bd2.src} alt='bd2' />
                      <div className='about-title1'>Wifi Hotspot</div>
                      <p className='mt-0'>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
        Sed do eiusmod tempor incididunt ut labore.
                      </p>
                    </div>
                    <div className='about-div b-div orange'>
                      <img src={images.Bd4.src} alt='bd4' />
                      <div className='about-title1'>24x7 Customer Support</div>
                      <p className='mt-0'>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
        Sed do eiusmod tempor incididunt ut labore.
                      </p>
                    </div>
                  </Col>
                </Row>
              </Col>
              <Col md={6}>
                <div className='benefit-right' style={{ height: '100%' }}>
                  <img className='img-fluid' src={images.Benefitright.src} alt='benefit' />
                </div>
              </Col>
            </Row>
       </Container>
    </section>

    <section className='partnership-card section-space pb-5 esim-phone' style={{ position: 'relative' }}>
      <Container>
        <Row>
          <Col md={12} className="col-sm-12 mb-4">
            <div className="main-title">How to Install BazTel eSIM in iPhone?</div>
            <p className="p-text">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.</p>
          </Col>
        </Row>
        <Row>
          <Col md={3}>
            <div className='phonediv'>
            <img src={images.Phn.src} alt='phn' />
              <div className='phone-title text-white'>Open Settings</div>
              <p className='text-white'>
              Open settings and look for Mobile Services
              </p>
            </div>
          </Col>
          <Col md={3}>
            <div className='phonediv'>
            <img src={images.Phn.src} alt='phn' />
              <div className='phone-title text-white'>Go to Mobile Service</div>
              <p className='text-white'>
              In mobile Services see Add eSIM
              </p>
            </div>
          </Col>
          <Col md={3}>
            <div className='phonediv'>
            <img src={images.Phn.src} alt='phn' />
              <div className='phone-title text-white'>Setup Mobile Services</div>
              <p className='text-white'>
              In setup mobile service USE QR code
              </p>
            </div>
          </Col>
          <Col md={3}>
            <div className='phonediv'>
            <img src={images.Phn.src} alt='phn' />
              <div className='phone-title text-white'>Open Photos</div>
              <p className='text-white'>
              Open photos and look scan QR code of the esim
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>

    <section className='partnership-card section-space advantage-partnership-div pb-0 bg-color before-div'>
      <img className='aboutwave1 aboutwaveimg' style={{ width: "auto", height: "auto" }} src={images.Aboutwave1.src} alt='aboutwave1' />
      <Container>
        <Row>
          <Col md={12} className="col-sm-12 mb-4" style={{ position: 'relative' }}>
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
            <div className='phonediv'>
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
            <div className='phonediv'>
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

    <section className='partnership-card section-space advantage-partnership-div pb-custom' style={{ position: 'relative' }}>
      <img className='aboutwave2' style={{ width: "35%", height: "auto", transform: "rotate(180deg)", top: "10%" }} src={images.Aboutwave2.src} alt='aboutwave2' />
      <Container>
        <Row>
          <Col md={12}>
            <div className="main-title">Why Choose an ESIM for CzechRepublic</div>
            <p className="p-text">It is a long established fact that a reader will be distracted</p>
          </Col>
        </Row>
        <Row>
          <Col md={12}>
          <div className='why-choose-esim-div destfive mt-5 d-flex align-items-center'>
            <div className="circle"></div>
            <div className='esim-div'>
              <img src={images.Esim51.src} alt='esim51' />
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
          <Row className='mt-5'>
          <Col md={12}>
          <div className='why-choose-esim-div destfive reverse-row why-esim-choose mt-5 d-flex align-items-center'>
            <div className="circle"></div>
            <div className='about-div esim1-div'>
              <div className='trip-title'>Your Trip to France Starts</div>
              <div className='sim-title'>with a Prepaid eSIM Card</div>
              <p className='sim-p'>
              Public Wi-Fi can be risky due to cyber threats. With our travel eSIM, customers get a secure network, allowing them to work and browse safely without compromising their data.
              </p>
            </div>
            <div className='esim-div'>
              <img src={images.Esim52.src} alt='esim52' />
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

export default Destination5;
