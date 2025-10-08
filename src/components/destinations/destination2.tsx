import images from '../../images/images';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Image from "next/image";
import DestinationSearch from '@/components/common/DestinationSearch';
import React, { useCallback, useEffect, useState } from 'react';
import CommonBanner from '@/components/common/CommonBanner';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import Accordion from 'react-bootstrap/Accordion';
import FaqSection from '@/components/common/FaqSection';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/RootReducer';
import { getPackages } from '@/store/actions/packageActions';
import { AppDispatch } from '@/store/store';
import { debounce } from 'lodash';
import PromoCode from '../common/PromoCode';
import { PackageModalProps, Country, Plan, Operator, TopUps, LocationNetwork,iphoneImages, androidImages, chunkArray,androidIphoneSteps } from './interfaces'
import { useRouter } from 'next/router';
import SupportModal from '../common/checkSupportModal';

const Destination2 = (props: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isNewSimPage, setIsNewSimPage] = useState<boolean>(true);
  const [plans, setPlans] = useState<any[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<any>(null); // State to manage the selected plan
  const [selectedCountry, setSelectedCountry] = useState<any>(null); // State to manage the selected plan
  const [showModal, setShowModal] = useState<boolean>(false); // State to manage modal visibility
  const countryCode = props.countryCode;
  const pageType = props.pageType;
  const destinationType = useSelector((state: RootState) => state.country.selectedCountry)
  const [dynamicData, setDynamicData] = useState<any>({})
  useEffect(() => {
    if (typeof countryCode !== "undefined") {
      dispatch(getPackages({ countryCode }));
    }
  }, [dispatch, countryCode]);
  console.log(destinationType, 'destinationType');

  useEffect(() => {
    if (pageType !== "new-sim") {
      setIsNewSimPage(false);
    }

  }, [pageType]);
const [countrySteps, setCountrySteps] = useState<any>(null);

const iphoneImages = [
  images.iphone1.src,
  images.iphone2.src,
  images.iphone3.src,
  images.iphone4.src,
];
  const [count, setCount] = useState(1); // Default count is set to 1
  const topUpsChunks = chunkArray(selectedPlan?.topUps || [], 2);
  const router = useRouter();
  const handleBuyNow = () => {
    const planId = selectedPlan.id;
    const orders = count; // Calculate total price
    if (pageType === "home") {
      router.push(`/order-summary/${planId}?orders=${orders}&package=${packageType}`);
    } else {
      router.push(`/users/billing-detail/${planId}?orders=${orders}&package=${packageType}`);
    }

  };

  const incrementCount = () => setCount(prevCount => (prevCount < 30 ? prevCount + 1 : prevCount));
  const decrementCount = () => {
    if (count > 1) {
      setCount(prevCount => prevCount - 1);
    }
  };

  const debouncedSearch = useCallback(
    debounce((value: string, countryCode: string) => {
      const isCountrySearch = value ? 1 : null;
      dispatch(getPackages({ countryCode, country: value, is_country_search: isCountrySearch }));
    }, 300),
    []
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value == "") {
      // If empty, set the value as the countryCode
      debouncedSearch("", countryCode);
    } else {
      debouncedSearch(value, countryCode);
    }
  };

  const packageData = useSelector((state: RootState) => state.package.packages);
  const country = useSelector((state: RootState) => state.package.country);
  const loading = useSelector((state: RootState) => state.package.loading);
  const packageType = useSelector((state: RootState) => state.package.packageType);
  console.log(country, 'country');

  useEffect(() => {
    setPlans(packageData);
  }, [packageData]);
  useEffect(() => {
    const countryJson = country?.dynamic_data && JSON.parse(country?.dynamic_data);
    setDynamicData(countryJson);
    setCountrySteps(androidIphoneSteps.find((step: any) => step.name === country?.name) || null);
  }, [country]);

  const handleChoosePlan = (planId: any) => {
    const selected = plans.find((plan: any) => plan.id === planId);
    setSelectedPlan(selected);
    setSelectedCountry(country);
    // setShowModal(true); 

  };
  console.log(selectedPlan, 'dynamicData');

  return (
      loading ? (
                    <div className="text-center">
                      <Spinner animation="border" />
                    </div>
                  ) : <>
      <section className='destination-banner'>
        <Container>
          <PromoCode dynamicData={dynamicData} buyImage={images.Page2_off_image.src} personImage={images.Girlimg.src} />

          <Row>
            <Col md={12}>
              <div className='lower-banner'>
                <div style={{ position: 'relative', width: '100%', borderRadius: '30px', height: '396px' }}>
                  <Image
                    src={country?.country_image ? `${process.env.NEXT_PUBLIC_BACKEND_URL+'images/country/'+country?.country_image}` : images.CanadaBanner.src}
                    alt="bannerbg"
                    fill
                    style={{ objectFit: 'cover', borderRadius: '30px' }}
                  />
                  <img className='b-arc' src={images.Barc.src} alt='barc' />
                </div>
                {/* <img className='banner-bg' src={country?.country_image ? `${process.env.NEXT_PUBLIC_BACKEND_URL+'images/country/'+country?.country_image}` : images.CanadaBanner.src} alt='bannerbg' /> */}
                <div className='d-title'><img src={ country?.flag} />eSIM for {country?.name}</div>
              </div>

              <div className='chooseplan-div'>
                <p className='choose-plan'>Choose Your Plan</p>
                <div className='row g-2' >
                  {plans?.length > 0 ? (
                    plans?.map((plan, index) => (
                      <div className='col-12 col-sm-6 col-md-4 col-lg-3 col-xl-2 custom-col-width'>
                        <div onClick={() => handleChoosePlan(plan.id)} className={`telecom-card1 mb-0 ${selectedPlan?.id == plan?.id ? 'selected' : ''}`}  >
                          <i className="fa-solid fa-circle-check"></i>
                          <ul >
                            <li>
                              <img alt="network" src={images.DataImg.src} className="me-2" />
                              {plan.volume}
                            </li>
                            <li>
                              <img alt="network" src={images.ValidityImg.src} className="me-2" />
                              {plan.duration} {plan.durationUnit}
                            </li>
                            {plan.plan_price == 0 ?  <li><p className='free-text'>Free</p> 
                                                            <img alt="network" src={images.PriceTag.src} className="me-2" />
                                                            <span className='usd-span'>{plan.plan_currency} ${plan.plan_price} - Buy Now</span>
                                                          </li>:
                              <li >
                                <img alt="network" src={images.PriceTag.src} className="me-2" />
                                <span className='usd-span'>{plan.plan_currency} ${plan.plan_price} - Buy Now</span>
                              </li>
                            }
                          </ul>
                        </div>
                      </div>
                    ))
                  ) : loading ? (
                    <div className="text-center">
                      <Spinner animation="border" />
                    </div>
                  ) : (
                    <p>No plans available for this country.</p>
                  )}
                </div>
                <p style={{marginTop:'20px'}} className='choose-plan-p'><i className="fa-solid fa-circle-exclamation"></i> Note: {countrySteps?.planNote ?? 'All Baztel plans are prepaid with no hidden fees. Make sure your device supports eSIM before purchase.'}</p>
                <div className='d-flex choice-flex'>
                  {
                    (selectedPlan && selectedPlan?.plan_price !== 0 && selectedPlan?.plan_duration_type === "Daily") && <div className='duration-choice'>
                      <span className='choice-span'>Choice of Duration</span>
                      <button><i className="fa-solid fa-minus" onClick={decrementCount}></i><span>{count}</span><i className="fa-solid fa-plus" onClick={incrementCount}></i></button>
                    </div>}
                  <button onClick={handleBuyNow} disabled={!selectedPlan?.id} className='checkout-btn'>Go to Checkout</button>
                  <button onClick={()=>{setShowModal(true)}} className='checkout-btn esim-btn'>Check if your device supports eSIMs</button>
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
                {loading ? (
                                    <div className="text-center">
                                      <Spinner animation="border" />
                                    </div>
                                  ) : <Tabs
                  defaultActiveKey="Key Features"
                  id="uncontrolled-tab-example"
                  className="mb-3"
                >
                  <Tab eventKey="Key Features" title="Key Features">
                    <div className="mega-menu-ul-outer">
                      <ul className="mega-menu-ul destination-ul">
                        {/* <p className='choose-plan key-feature-title'>Key Features</p> */}
                        <div className='k-feature-div-overflow'>
                          {dynamicData?.key_features?.value?.split('\n').map((item: any, index: number) => {
                            const cleaned = item.replace(/^•\s*/, '');
                            const [title, ...rest] = cleaned.split(':');
                            const content = rest.join(':').trim();

                            return (
                              <Row className='mb-2' key={index}>
                                <Col md={4}>
                                  <div className='key-feature-left align-items-start text-break'>
                                    <img  className='mt-1.5' src={images.Rightarrow.src} alt='GroupArrow' />{title.trim()}:
                                  </div>
                                </Col>
                                <Col md={8}>
                                  <div className='key-feature-right'>
                                    {content}
                                  </div>
                                </Col>
                              </Row>
                            );
                          }) ?? 'Not Added Till.'}
                        </div>

                      </ul>
                    </div>
                  </Tab>

                  <Tab eventKey="Description" title="Description">
                    <Row style={{ textAlign: 'start', marginTop: '30px' }}>
                      {dynamicData?.description?.value ? (
                            dynamicData.description?.value
                              ?.split(/(?<=\.)\s+(?=\w.*?:)/)
                              ?.map((entry: string, index: number) => {
                                if (!entry?.includes(':')) {
                                  return (
                                    <Row className="mb-2" key={index}>
                                      <Col>
                                        <div>{entry?.trim()}</div>
                                      </Col>
                                    </Row>
                                  );
                                }

                                const [key, ...rest] = entry?.split(':');
                                const value = rest?.join(':')?.trim();

                                return (
                                  <Row className="mb-2" key={index}>
                                    <Col md={4}>
                                      <div className="key-feature-left align-items-start text-break">
                                        <img className='mt-1.5' src={images.Rightarrow.src} alt="arrow" /> {key?.trim()}:
                                      </div>
                                    </Col>
                                    <Col md={8}>
                                      <div className="key-feature-right">{value}</div>
                                    </Col>
                                  </Row>
                                );
                              })
                          ) : (
                            <div>Not Added Till.</div>
                          )}
                    </Row>
                  </Tab>

                  <Tab eventKey="Technical Details" title="Technical Details">
                    <Row style={{ textAlign: 'start', marginTop: '30px' }}>
                      {dynamicData?.technical_details?.value ? (
                        dynamicData.technical_details?.value
                              ?.split(/(?<=\.)\s+(?=\w.*?:)/)
                              ?.map((entry: string, index: number) => {
                                if (!entry?.includes(':')) {
                                  return (
                                    <Row className="mb-2" key={index}>
                                      <Col>
                                        <div>{entry?.trim()}</div>
                                      </Col>
                                    </Row>
                                  );
                                }

                                const [key, ...rest] = entry?.split(':');
                                const value = rest?.join(':')?.trim();

                                return (
                                  <Row className="mb-2" key={index}>
                                    <Col md={4}>
                                      <div className="key-feature-left align-items-start text-break">
                                        <img className='mt-1.5' src={images.Rightarrow.src} alt="arrow" /> {key?.trim()}:
                                      </div>
                                    </Col>
                                    <Col md={8}>
                                      <div className="key-feature-right">{value}</div>
                                    </Col>
                                  </Row>
                                );
                              })
                          ) : (
                            <div>Not Added Till.</div>
                          )}
                    </Row>
                  </Tab>

                  <Tab eventKey="Additional Information" title="Additional Information">
                    <Row style={{ textAlign: 'start', marginTop: '30px' }}>
                      {dynamicData?.additional_info?.value ? (
                        dynamicData?.additional_info?.value
                              ?.split(/(?<=\.)\s+(?=\w.*?:)/)
                              ?.map((entry: string, index: number) => {
                                if (!entry?.includes(':')) {
                                  return (
                                    <Row className="mb-2" key={index}>
                                      <Col>
                                        <div>{entry?.trim()}</div>
                                      </Col>
                                    </Row>
                                  );
                                }

                                const [key, ...rest] = entry?.split(':');
                                const value = rest?.join(':')?.trim();

                                return (
                                  <Row className="mb-2" key={index}>
                                    <Col md={4}>
                                      <div className="key-feature-left align-items-start text-break">
                                        <img className='mt-1.5' src={images.Rightarrow.src} alt="arrow" /> {key?.trim()}:
                                      </div>
                                    </Col>
                                    <Col md={8}>
                                      <div className="key-feature-right">{value}</div>
                                    </Col>
                                  </Row>
                                );
                              })
                          ) : (
                            <div>Not Added Till.</div>
                          )}
                    </Row>
                  </Tab>

                  {(selectedPlan?.id && selectedPlan?.topUps?.length > 0) && <Tab eventKey="Top-up Packages" title="Top-up Packages"> 
                          <div className="row g-2">
                            {
                              selectedPlan?.topUps?.length > 0 && selectedPlan.topUps.map((planData: any, index: any) => {
                                return <div className="col-lg-4">
                                  <div className='v-plan-outer cursor-pointer'>
                                    <div className={`telecom-card1 p-0 mb-0 bg-white ${selectedPlan?.id == planData?.id ? 'selected' : ''}`} >
                                      <i className="fa-solid fa-circle-check"></i>
                                      <ul className='py-2 px-3 pt-3'>
                                        <li>
                                          <img alt="network" src={images.DataImg.src} className="me-2" />
                                          {planData.volume}
                                        </li>
                                        <li>
                                          <img alt="network" src={images.ValidityImg.src} className="me-2" />
                                          {planData.duration} {planData.durationUnit}
                                        </li>
                                      </ul>
                                      <button onClick={() => {
                                        handleChoosePlan(planData?.id);
                                        setTimeout(() => {
                                          handleBuyNow()
                                          // document.getElementById('checkoutButtonId')?.click();
                                        }, 500)
                                      }} className='btn btn-primary w-100' style={{ borderRadius: '0 0 10px 10px', fontSize: 12 }}>{planData.plan_currency} ${planData.plan_price} - Buy Now</button>
                                    </div>
                                  </div>
                                </div>
                              })
                            }
                          </div>
                        </Tab>}
                </Tabs>}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section-space" style={{ position: 'relative' }}>
        <img className='aboutwave1' style={{ width: "auto", height: "auto", top: '35%' }} src={images.Aboutwave1.src} alt='aboutwave1' />
        <img className='aboutwave2' style={{ width: "auto", height: "auto", bottom: '10%' }} src={images.Aboutwave2.src} alt='aboutwave2' />
        <Container>
        {loading ? (
                            <div className="text-center">
                              <Spinner animation="border" />
                            </div>
                          ) : <>  <Row>
            <Col md={8} className="offset-md-2 col-sm-12 mb-4">
              <div className="main-title">Benefit of BazTel eSIM</div>
              <p className="p-text">{dynamicData?.benefits_info?.value ?? ''}</p>
            </Col>
          </Row>
          <Row>
            <Col md={5}>
              <img className='why-choose-us-img' src={images.Whychooseus.src} alt='whychooseus' />
            </Col>
            <Col md={7}>
              <Row>
                {dynamicData?.benefits?.map((benefit: any, index: number) => {
                  return <Col md={6}>
                    <div className='about-div b-div'>
                      <img src={benefit?.image_url || images.Bd1.src} alt='bd1' />
                      <div className='about-title1'>{benefit?.subtitle ?? ''}</div>
                      <p>
                        {benefit?.description ?? ''}
                      </p>
                    </div>
                  </Col>
                })}</Row>
            </Col>
          </Row></>}
        </Container>
      </section>

      <section style={{backgroundImage:`url(${images.AdvantagesPage2.src})`, backgroundSize:'cover',backgroundRepeat:'no-repeat'}} className='partnership-card section-space why-baztel advantage-partnership-div advantage-partnership-div1'>
        <Container>
          {loading ? (
                              <div className="text-center">
                                <Spinner animation="border" />
                              </div>
                            ) : <><Row>
            <Col md={8} className="offset-md-2 col-sm-12 mb-4">
              <div className="main-title">Advantage of eSIM</div>
              <p className="p-text">{dynamicData?.advantages_info?.value ?? ''}</p>
            </Col>
          </Row>
          <Row>
            <Col md={12} className='advantage-row'>
              {
                dynamicData?.advantages?.map((advantage: any, index: number) => {
                  const imagesArray = [images.GrowIcon.src, images.Up1.src, images.Up2.src];
                  const randomImage = imagesArray[Math.floor(Math.random() * imagesArray.length)];
                  return <div className='about-div up-div circle-about-div'>
                    <div className='dotted-div'></div>
                    <div>
                      <img style={{ width: '30%' }} src={advantage?.image_url || randomImage} alt='upicon' />
                      <div className='about-title1'>{advantage?.subtitle ?? ''}</div>
                      <p>
                        {advantage?.description ?? ''}
                      </p>
                    </div>
                  </div>
                })
              }
            </Col>
          </Row></>}
        </Container>
      </section>

      <section className='partnership-card section-space pb-5' style={{ position: 'relative' }}>
        <img className='aboutwave1' style={{ width: "auto", height: "auto" }} src={images.Aboutwave1.src} alt='aboutwave1' />
        <img className='aboutwave2' style={{ width: "auto", height: "auto" }} src={images.Aboutwave2.src} alt='aboutwave2' />
        <Container>
          <Row>
            <Col md={8} className="offset-md-2 col-sm-12 mb-4">
              <div className="main-title">How to Install BazTel eSIM in iPhone?</div>
              <p className="p-text">{countrySteps?.howIphone}</p>
            </Col>
          </Row>
          <Row>
            {countrySteps?.iphoneSteps?.map((step:any, index:any)=>{
              return   <Col md={6}>
              <div className='phonediv circle-phonediv'>
                <img style={{ width: '50%' }} src={iphoneImages[index] ?? images.iphone1.src} alt='circlephn' />
                <div className='phone-title'>{step?.key ?? ''}</div>
                <p>
                 {step?.value ?? ''}
                </p>
              </div>
            </Col>})}
          </Row>
        </Container>
      </section>

      <section style={{backgroundImage:`url(${images.ZigZagAndroid.src})`,backgroundRepeat:'no-repeat'}} className='partnership-card section-space advantage-partnership-div install-baztel-section pb-5'>
        <Container>
          <Row>
            <Col md={8} className="offset-md-2 col-sm-12 mb-4">
              <div className="main-title">How to Install BazTel eSIM in Android?</div>
              <p className="p-text">{countrySteps?.howAndroid}</p>
            </Col>
          </Row>
          <Row>
            {countrySteps?.androidSteps?.map((step:any, index:any)=>{
              return <Col md={3}>
              <div className='phonediv'>
                <img src={androidImages[index] ?? images.android1.src} alt='phn' />
                <div className='phone-title'>{step?.key ?? ''}</div>
                <p>
                  {step?.value ?? ''}
                </p>
              </div>
            </Col>
            })}
          </Row>
        </Container>
      </section>

      <section className='section-space choose-destination mt-0 faq-s'>
        <FaqSection id={destinationType?.id ?? null} pageType="home" />
      </section>
      {showModal && (
            <SupportModal
              show={showModal}
              handleClose={() => setShowModal(false)}
            />
          )}
    </>
  );
}

export default Destination2;
