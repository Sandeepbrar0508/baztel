import images from '../../images/images';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Image from "next/image";
import DestinationSearch from '@/components/common/DestinationSearch';
import React, { useCallback, useEffect, useState, useRef } from 'react';
import CommonBanner from '@/components/common/CommonBanner';
import { Container, Row, Col, Spinner, Carousel } from 'react-bootstrap';
import Accordion from 'react-bootstrap/Accordion';
import FaqSection from '@/components/common/FaqSection';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/RootReducer';
import { getPackages } from '@/store/actions/packageActions';
import { AppDispatch } from '@/store/store';
import { debounce } from 'lodash';
import PackageModal from '../common/packageModal';
import PromoCode from '../common/PromoCode';
import { useRouter } from 'next/router';
import SupportModal from '../common/checkSupportModal';
import { PackageModalProps, Country, Plan, Operator, TopUps, LocationNetwork, chunkArray,androidIphoneSteps,iphoneImages, androidImages } from './interfaces'
const Destination1 = (props: any) => {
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
  const [countrySteps, setCountrySteps] = useState<any>(null);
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

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const scrollTargetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const scrollTarget = scrollTargetRef.current;

    if (!section || !scrollTarget) return;

const onWheel = (event: WheelEvent) => {
  const { scrollTop, scrollHeight, clientHeight } = scrollTarget;

  const isScrollingDown = event.deltaY > 0;
  const isScrollingUp = event.deltaY < 0;

  const threshold = 1;

  const atBottom = scrollTop + clientHeight >= scrollHeight - threshold;
  const atTop = scrollTop <= threshold;

  const canScroll = !(isScrollingDown && atBottom) && !(isScrollingUp && atTop);

  if (canScroll) {
    event.preventDefault();
    scrollTarget.scrollTop += event.deltaY;
  }
};

    section.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      section.removeEventListener('wheel', onWheel);
    };
  }, []);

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
             
  return (
        
      <>
      <section className='destination-banner'>
        <Container>
          <PromoCode dynamicData={dynamicData} buyImage={images.Page1_off_image.src} />
        </Container>
      </section>

      <section ref={sectionRef} className="choose-destination-right">
        {/* {
              loading ? (
                <div className="text-center">
                  <Spinner animation="border" />
                </div>
              ) :  */}
        <Container>
          <Row>
            <Col md={5}>
             {country?.country_image && <div className='dest-left choose-destination-left'>
                <img src={country?.country_image && `${process.env.NEXT_PUBLIC_BACKEND_URL + 'images/country/' + country?.country_image}` } alt='dest1' />
              </div>}
            </Col>
            <Col md={7}>
              <div
                ref={scrollTargetRef}
                className="dest-right"
                style={{
                  flex: 2,
                  overflowY: 'auto',
                  padding: '1rem',
                  maxHeight: '670px',
                }}
              >
                <div className='d-title'><img src={country?.flag} />eSIM for {country?.name}</div>
                {/* <span className='usd-title'>USD 3.99</span> */}
                <p className='choose-plan'>Choose Your Plan</p>
                <div className='d-flex flex-wrap gap-3'>
                  {plans?.length > 0 ? (
                    plans?.map((plan, index) => (
                      <div onClick={() => handleChoosePlan(plan.id)} className='v-plan-outer cursor-pointer' style={{ width: "48%" }}>
                        <div className={`telecom-card1 ${selectedPlan?.id == plan?.id ? 'selected' : ''}`} style={{ border: `${selectedPlan?.id == plan?.id ? 'selected' : ''}` }}>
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
                            {plan.plan_price == 0 ? <li> <p className='free-text'>Free</p> 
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
                <p className='choose-plan-p'><i className="fa-solid fa-circle-exclamation"></i> Note: {countrySteps?.planNote ?? 'All Baztel plans are prepaid with no hidden fees. Make sure your device supports eSIM before purchase.'}</p>
                {/* <li className='mb-0'>
                                        {plan && plan?.plan_duration_type === "Daily" && (
                                        )}

                                    </li> */}
                {
                  (selectedPlan && selectedPlan?.plan_price !== 0 && selectedPlan?.plan_duration_type === "Daily") && <div className='duration-choice'>
                    <span className='choice-span'>Choice of Duration</span>
                    <button><i className="fa-solid fa-minus" onClick={decrementCount}></i><span>{count}</span><i className="fa-solid fa-plus" onClick={incrementCount}></i></button>
                  </div>
                }

                <button onClick={handleBuyNow} id='checkoutButtonId' disabled={!selectedPlan?.id} className='checkout-btn'>Go to Checkout</button>
                <button onClick={()=>{setShowModal(true)}} className='checkout-btn esim-btn'>Check if your device supports eSIMs</button>
                <div className='key-feature'>
                  {loading ? (
                    <div className="text-center">
                      <Spinner animation="border" />
                    </div>
                  ) : <div className="accordian-custom">
                    <Accordion defaultActiveKey="0">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>Key Features</Accordion.Header>
                        <Accordion.Body>
                          {dynamicData?.key_features?.value?.split('\n').map((item: any, index: number) => {
                            const cleaned = item.replace(/^•\s*/, '');
                            const [title, ...rest] = cleaned.split(':');
                            const content = rest.join(':').trim();

                            return (
                              <Row className="mb-2" key={index}>
                                <Col md={4}>
                                  <div className="key-feature-left align-items-start text-break">
                                    <img src={images.Rightarrow.src} alt="arrow" /> {title.trim()}:
                                  </div>
                                </Col>
                                <Col md={8}>
                                  <div className="key-feature-right">{content}</div>
                                </Col>
                              </Row>
                            );
                          }) ?? 'Not Added Till.'}
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="1">
                        <Accordion.Header>Description</Accordion.Header>
                        <Accordion.Body>
                          {dynamicData?.description?.value ? (
                            dynamicData.description?.value
                              ?.split(/(?<=\.)\s+(?=\w.*?:)/) // Split sentences based on pattern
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
                                        <img src={images.Rightarrow.src} alt="arrow" /> {key?.trim()}:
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
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="2">
                        <Accordion.Header>Technical Details</Accordion.Header>
                        <Accordion.Body>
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
                                        <span><img src={images.Rightarrow.src} alt="arrow" /></span>
                                        {key?.trim()}:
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
                        </Accordion.Body>
                      </Accordion.Item>
                      <Accordion.Item eventKey="3">
                        <Accordion.Header>Additional Information</Accordion.Header>
                        <Accordion.Body>
                          {dynamicData?.additional_info?.value ? (
                            dynamicData.additional_info?.value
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
                                        <img src={images.Rightarrow.src} alt="arrow" /> {key?.trim()}:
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
                        </Accordion.Body>
                      </Accordion.Item>
                      {(selectedPlan?.id && selectedPlan?.topUps?.length > 0) && <Accordion.Item eventKey="5">
                        <Accordion.Header>Top-Up Packages</Accordion.Header>
                        <Accordion.Body className='px-0'>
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
                        </Accordion.Body>
                      </Accordion.Item>}
                    </Accordion>
                  </div>}
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        {/* } */}
      </section>

      <section className="section-space">
        <Container>
          <Row>
            <Col md={8} className="offset-md-2 col-sm-12">
              <div className="main-title">Benefit of BazTel eSIM</div>
              <p className="p-text mb-4">{dynamicData?.benefits_info?.value ?? ''}</p>
            </Col>
          </Row>
          <Row className='gy-4 benefit-row'>
            {
              loading ? (
                <div className="text-center">
                  <Spinner animation="border" />
                </div>
              ) : dynamicData?.benefits?.length ? dynamicData?.benefits?.map((benefit: any, index: number) => {
                const classes = ['one', 'two', 'three', 'fourth']; // rotate through these
                const appliedClass = classes[index % classes.length];
                const imagesArray = [images.GlobalCoverage.src, images.LocalRates.src, images.InstantActivation.src, images.EcoFriendly.src];
                const appliedImage = imagesArray[index % imagesArray.length];
                return (
                  <Col md={6} key={index}>
                    <div className={`about-div ${appliedClass}`}>
                      <img
                        style={{ width: "auto", height: "auto" }}
                        src={benefit?.image_url || appliedImage}
                        alt={`benefit-${index}`}
                      />
                      <div className='about-title1'>{benefit?.subtitle ?? ''}</div>
                      <p>{benefit?.description ?? ''}</p>
                    </div>
                  </Col>
                )
              }) : <Col md={4}>
                <div className='about-div'>
                  <img style={{ width: "auto", height: "auto" }} src={images.GrowIcon.src} alt='about1' />
                  <div className='about-title1'>Benefit 1</div>
                  <p>
                    Benefit 1 for {country?.name ?? ""}
                  </p>
                </div>
              </Col>
            }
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
              <p className="p-text">{dynamicData?.advantages_info?.value ?? ''}</p>
            </Col>
          </Row>
          <Row>
            {
              loading ? (
                <div className="text-center">
                  <Spinner animation="border" />
                </div>
              ) : dynamicData?.advantages?.length ? dynamicData?.advantages?.map((advantage: any, index: number) => {
                const classes = ['one', 'two', 'three']; // rotate through these
                const imagesArray = [images.GrowIcon.src, images.Up1.src, images.Up2.src];
                const appliedImage = imagesArray[index % imagesArray.length];
                return <Col md={4}>
                  <div className='about-div'>
                    <img style={{ width: "auto", height: "auto" }} src={advantage?.image_url || appliedImage} alt='about1' />
                    <div className='about-title1'>{advantage?.subtitle ?? ''}</div>
                    <p>
                      {advantage?.description ?? ''}
                    </p>
                  </div>
                </Col>
              }) : (
                <p>Not Added Till.</p>
              )
            }
          </Row>
        </Container>
      </section>

      <section className='partnership-card section-space pb-5'>
        <Container>
          <Row>
            <Col md={8} className="offset-md-2 col-sm-12 mb-4">
              <div className="main-title">How to Install BazTel eSIM in iPhone?</div>
              <p className="p-text">{countrySteps?.howIphone}</p>
            </Col>
          </Row>
          <Row>
           {countrySteps?.iphoneSteps?.map((step:any, index:any)=>{
              return  <Col md={3}>
              <div className='phonediv'>
                <img src={iphoneImages[index] ?? images.iphone2.src} alt='phn' />
                <div className='phone-title'>{step?.key ?? ''}</div>
                <p>
                 {step?.value ?? ''}
                </p>
              </div>
            </Col>})}
          </Row>
        </Container>
      </section>

      <section className='partnership-card section-space why-baztel advantage-partnership-div'>
        <img className='aboutwave1' style={{ width: "auto", height: "auto" }} src={images.Aboutwave1.src} alt='aboutwave1' />
        <img className='aboutwave2' style={{ width: "auto", height: "auto" }} src={images.Aboutwave2.src} alt='aboutwave2' />
        <Container>
          <Row>
            <Col md={8} className="offset-md-2 col-sm-12 mb-4">
              <div className="main-title">How to Install BazTel eSIM in Android?</div>
              <p className="p-text">{countrySteps?.howAndroid}</p>
            </Col>
          </Row>
          <Row>
            {countrySteps?.androidSteps?.map((step:any, index:any)=>{
              return <Col md={3} key={index}>
              <div className='phonediv'>
                <img src={androidImages[index] ?? images.android1.src} alt='phn' />
                <div className='phone-title'>{step?.key ?? ''}</div>
                <p>
                  {step?.value ?? ''}
                </p>
              </div>
            </Col>})}
          </Row>
        </Container>
      </section>

      <section className='partnership-card section-space esimsection-outer pb-4'>
        <img className='aboutwave1' style={{ width: "auto", height: "auto" }} src={images.Aboutwave1.src} alt='aboutwave1' />
        <div className='circle'></div>
        <Container>
          <Row>
            <Col md={8} className="offset-md-2 col-sm-12 mb-4">
              <div className="main-title">Why Choose an eSIM for {country?.name}</div>
              <p className="p-text">{dynamicData?.choose_info?.value ?? ''}</p>
            </Col>
          </Row>
          {
            loading ? (
              <div className="text-center">
                <Spinner animation="border" />
              </div>
            ) : dynamicData?.choosePoints?.length ? dynamicData?.choosePoints?.map((choosePoint: any, index: any) => {
              return index % 2 == 0 ? <Row>
                <Col md={6}>
                  <div className='about-div esim1-div'>
                    {/* <div className='trip-title'>Your Trip to {country?.name} Starts</div> */}
                    <div className='sim-title'>{choosePoint?.subtitle}</div>
                    <p className='sim-p'>
                      {choosePoint?.description} </p>
                  </div>
                </Col>
                <Col md={6}>
                  <div className='esim-div mt-4'>
                    <img src={images.Esim1.src} alt='esim1' />
                  </div>
                </Col>
              </Row> : <Row>
                <Col md={6}>
                  <div className='esim-div'>
                    <img src={images.Esim2.src} alt='esim2' />
                  </div>
                </Col>
                <Col md={6}>
                  <div className='about-div esim1-div mt-5'>
                    <div className='sim-title'>{choosePoint?.subtitle}</div>
                    <p className='sim-p'>
                      {choosePoint?.description} </p>
                  </div>
                </Col>
              </Row>
            }) : <Row>
              <Col md={6}>
                <div className='esim-div'>
                  <img src={images.Esim2.src} alt='esim2' />
                </div>
              </Col>
              <Col md={6}>
                <div className='about-div esim1-div mt-5'>
                  <div className='trip-title'>Your Trip to {country?.name} Starts</div>
                  <div className='sim-title'>with a Prepaid eSIM Card</div>
                  <p className='sim-p'>
                    Public Wi-Fi can be risky due to cyber threats. With our travel eSIM, customers get a secure network, allowing them to work and browse safely without compromising their data.
                  </p>
                </div>
              </Col>
            </Row>
          }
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

export default Destination1;
