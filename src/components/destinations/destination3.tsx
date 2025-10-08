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
import { PackageModalProps, Country, Plan, Operator, TopUps, LocationNetwork, chunkArray, iphoneImages, androidImages } from './interfaces'
import { useRouter } from 'next/router';
import CheckSupportModal from '../common/checkSupportModal';

const Destination3 = (props: any) => {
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
  const [discount, setDiscount] = useState<any>({})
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
  }, [country]);

  const handleChoosePlan = (planId: any) => {
    const selected = plans.find((plan: any) => plan.id === planId);
    setSelectedPlan(selected);
    setSelectedCountry(country);
    // setShowModal(true); 

  };
  useEffect(() => {
    if (dynamicData) {
     const text = dynamicData?.banner_description || '';
    const match = text?.match(/(\d+)%/);

    const discount = match ? parseInt(match[1]) : null;
    if (discount) {
      setDiscount(discount);
    } else {    
    setDiscount(null);
    }
  }
  }, [dynamicData]);
  
  return (
      loading ? (
                    <div className="text-center">
                      <Spinner animation="border" />
                    </div>
                  ) :<>
      <section className='destination-banner mt-0'>
       {<> 
       <div className='dest-c-banner-outer' style={{ position: 'relative', width: '100%' }}>
        <Image
          src={(!loading && country?.country_image) && `${process.env.NEXT_PUBLIC_BACKEND_URL + 'images/country/' + country?.country_image}`}
          alt="banner"
          className='dest-c-banner'
          fill
          style={{ objectFit: 'cover' }}
        />
      </div>
       {/* <img className='dest-c-banner'  src={(!loading && country?.country_image) && `${process.env.NEXT_PUBLIC_BACKEND_URL + 'images/country/' + country?.country_image}`} alt='banner' /> */}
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
                <div className='d-title'><img src={country?.flag ?? images.Country79.src} />eSIM for {country?.name}</div>
                <p className='banner-p-text'>Get an eSIM card for {country?.name} and enjoy reliable and affordable internet access on your trip.</p>
                <p className='choose-plan'>Choose Your Plan</p>
                {/* <div className="telecom-card1 selected unlimited-text">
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
                  </div> */}
                  <div className='v-plan-outer destination-c-plan'>

                  
                <div className='row'>
                  {plans?.length > 0 ? (
                    plans?.map((plan, index) => (
                      <div className='col-12 col-sm-6 col-md-4 col-lg-3 col-xl-3 ' key={index}>
                        <div onClick={() => handleChoosePlan(plan.id)} className={`telecom-card1 mb-2 ${selectedPlan?.id == plan?.id ? 'selected' : ''}`}  >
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
                            {plan.plan_price == 0 ? <li >
                              <p className='free-text'>Free</p> 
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
                </div>
                <p className='choose-plan-p'><i className="fa-solid fa-circle-exclamation"></i> Note: {dynamicData?.plan_notes ?? ''}</p>
                <div className='d-flex choice-flex'>
                  {(selectedPlan && selectedPlan?.plan_price !== 0 && selectedPlan?.plan_duration_type === "Daily") && <div className='duration-choice'>
                    <span className='choice-span'>Choice of Duration</span>
                    <button><i className="fa-solid fa-minus" onClick={decrementCount}></i><span>{count}</span><i className="fa-solid fa-plus" onClick={incrementCount}></i></button>
                  </div>}
                  <button onClick={handleBuyNow} disabled={!selectedPlan?.id} className='checkout-btn'>Go to Checkout</button>
                  <button onClick={() => { setShowModal(true) }} className='checkout-btn esim-btn'>Check if your device supports eSIMs</button>
                </div>
              </div>
            </Col>
          </Row>

          <Row className='mt-5'>
            <Col md={12}>
              <div className="tabs-custom destination-three-tabs">
                {loading ? (
                  <div className="text-center">
                    <Spinner animation="border" />
                  </div>
                ) : <Tabs
                  defaultActiveKey="Key Features"
                  id="uncontrolled-tab-example"
                >
                  <Tab eventKey="Key Features" title="Key Features">
                    <div className="mega-menu-ul-outer">
                      <ul className="mega-menu-ul destination-ul">
                        <p className='choose-plan key-feature-title'>Key Features</p>
                        <div className='k-feature-div-overflow'>
                          {dynamicData?.key_features?.value?.split('\n').map((item: any, index: number) => {
                            const cleaned = item.replace(/^•\s*/, '');
                            const [title, ...rest] = cleaned.split(':');
                            const content = rest.join(':').trim();

                            return (
                              <Row className="mb-3" key={index}>
                                <Col md={3}>
                                  <div className="key-feature-left align-items-start text-break">
                                    <i className="fa-solid fa-arrow-right-long long-arrow"></i> {title.trim()}:
                                  </div>
                                </Col>
                                <Col md={9}>
                                  <div className="key-feature-right">{content}</div>
                                </Col>
                              </Row>
                            );
                          }) ?? 'Not Added Till.'}

                        </div>
                      </ul>
                    </div>
                  </Tab>

                  <Tab eventKey="Description" title="Description">
                    <div className="mega-menu-ul-outer">
                      <ul className="mega-menu-ul destination-ul">
                        <p className='choose-plan key-feature-title'>Description</p>
                        <div className='k-feature-div-overflow'>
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
                                    <Col md={3}>
                                      <div className="key-feature-left align-items-start text-break">
                                        <i className="fa-solid fa-arrow-right-long long-arrow"></i>  {key?.trim()}:
                                      </div>
                                    </Col>
                                    <Col md={9}>
                                      <div className="key-feature-right">{value}</div>
                                    </Col>
                                  </Row>
                                );
                              })
                          ) : (
                            <div>Not Added Till.</div>
                          )}
                        </div>
                      </ul>
                    </div>
                  </Tab>

                  <Tab eventKey="Technical Details" title="Technical Details">
                    <div className="mega-menu-ul-outer">
                      <ul className="mega-menu-ul destination-ul">
                        <p className='choose-plan key-feature-title'>Technical Details</p>
                        <div className='k-feature-div-overflow'>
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
                                    <Col md={3}>
                                      <div className="key-feature-left align-items-start text-break">
                                        <span><i className="fa-solid fa-arrow-right-long long-arrow"></i> </span>
                                        {key?.trim()}:
                                      </div>
                                    </Col>
                                    <Col md={9}>
                                      <div className="key-feature-right">{value}</div>
                                    </Col>
                                  </Row>
                                );
                              })
                          ) : (
                            <div>Not Added Till.</div>
                          )}
                        </div>
                      </ul>
                    </div>
                  </Tab>

                  <Tab eventKey="Additional Information" title="Additional Information">
                    <div className="mega-menu-ul-outer">
                      <ul className="mega-menu-ul destination-ul">
                        <p className='choose-plan key-feature-title'>Additional Information</p>
                        <div className='k-feature-div-overflow'>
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
                                    <Col md={3}>
                                      <div className="key-feature-left align-items-start text-break">
                                        <i className="fa-solid fa-arrow-right-long long-arrow"></i>  {key?.trim()}:
                                      </div>
                                    </Col>
                                    <Col md={9}>
                                      <div className="key-feature-right">{value}</div>
                                    </Col>
                                  </Row>
                                );
                              })
                          ) : (
                            <div>Not Added Till.</div>
                          )}
                        </div>
                      </ul>
                    </div>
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
        </>}
      </section>


      <section style={{backgroundImage:`url(${images.Page3Advantages.src})`}} className='partnership-card section-space why-baztel advantage-partnership-div advantage2-div mt-5 pb-0'>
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


      <section className='section-space off-banner-section'>
        <Container>
          <Row>
            <Col md={12}>
              <div className='offer-inner destination-offer-inner position-relative'>
                <img src={images.Page3_off_image.src} alt='offbanner' />
               {(typeof discount !=='object' && discount) ? <div className='position-absolute bottom-0 my-auto d-flex align-items-left justify-content-center flex-column left-0 w-[300px]' style={{top:'12%', left: '15%'}}>
                  <h2 className='text-dark first-buy-text' style={{ display: 'block', marginBottom: '10px' }}>
                    <span style={{ display: 'block', marginBottom: '10px' }}>on your first buy </span>
                    <span className='off-text-outline'>off</span><span className='five-text'>{discount}%</span> 
                  </h2>
                  {/* <h2 className='text-dark' style={{fontSize:56}}>{dynamicData?.banner_description ?? ''}</h2> */}
                  <p className='text-dark fs-5 text-left'>Promo Code: {dynamicData?.banner_code ?? ''}</p>
                </div>: <div className='position-absolute bottom-0 my-auto d-flex align-items-left justify-content-center flex-column left-0 w-[300px]' style={{top:'12%', left: '15%'}}>
                  <h2 className='text-dark first-buy-text' style={{ display: 'block', marginBottom: '10px' }}>
                    <span style={{ display: 'block', marginBottom: '10px' }}>No Discount available!</span>
                  </h2>
                </div>}
              </div>
            </Col>
          </Row>
          {/* <PromoCode dynamicData={dynamicData} buyImage={images.Page3_off_image.src} /> */}
        </Container>
      </section>

      <section  style={{backgroundImage:`url(${images.BenefitsPage3.src})`,backgroundPosition:'center center',backgroundRepeat:'no-repeat',position: 'relative'}} className="section-space" >
        <Container>
          <Row>
            <Col md={8} className="offset-md-2 col-sm-12 mb-4">
              <div className="main-title">Benefit of BazTel eSIM</div>
              <p className="p-text">{dynamicData?.benefits_info?.value ?? ''}</p>
            </Col>
          </Row>
          <Row className="baztel-bg-section">
            <Col md={12}>
              {
                loading ? (
                  <div className="text-center">
                    <Spinner animation="border" />
                  </div>
                ) : dynamicData?.benefits?.length ? (
                  (() => {
                    const classes = ['one', 'two', 'three', 'fourth'];
                    const imagesArray = [
                      images.GlobalCoverage.src,
                      images.LocalRates.src,
                      images.InstantActivation.src,
                      images.EcoFriendly.src
                    ];

                    const rows = [];
                    for (let i = 0; i < dynamicData?.benefits?.length; i += 2) {
                      rows.push(
                        <Row key={i}>
                          {[0, 1].map(offset => {
                            const benefit = dynamicData?.benefits[i + offset];
                            if (!benefit) return null;

                            const appliedClass = classes?.[(i + offset) % classes?.length];
                            const appliedImage = imagesArray?.[(i + offset) % imagesArray?.length];

                            return (
                              <Col md={6} key={i + offset}>
                                <div className={`about-div b-div ${offset === 1 ? 'margin-left-auto' : ''} mb-5`}>
                                  <div className='baztel-bg-div'>
                                    <img src={benefit?.image_url ?? appliedImage} alt={`benefit-${i + offset}`} />
                                    <div className='about-title1'>{benefit?.subtitle}</div>
                                  </div>
                                  <p>{benefit?.description}</p>
                                </div>
                              </Col>
                            );
                          })}
                        </Row>
                      );
                    }
                    return rows;
                  })()
                ) : (
                  <Col md={4}>
                    <div className='about-div'>
                      <img style={{ width: "auto", height: "auto" }} src={images.GrowIcon.src} alt='about1' />
                      <div className='about-title1'>Benefit 1</div>
                      <p>Benefit 1 for {country?.name ?? ""}</p>
                    </div>
                  </Col>
                )
              }
            </Col>
          </Row>
        </Container>
      </section>

      <section className='partnership-card section-space pb-5 pt-0' style={{ position: 'relative' }}>
        <Container className='install-baztel-container'>
          <Row>
            <Col md={8} className="offset-md-2 col-sm-12 mb-4">
              <div className="main-title">How to Install BazTel eSIM in iPhone?</div>
              <p className="p-text">{dynamicData?.how_iphone?.value ?? ''}</p>
            </Col>
          </Row>
          <Row>
            {dynamicData?.iphonePoints?.map((step: any, index: any) => {
              return <Col md={6}>
                <div className='phonediv'>
                  <img style={{ width: 'auto' }} src={iphoneImages[index] ?? images.iphone1.src} alt='Phnc' />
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

      <section className='partnership-card section-space advantage-partnership-div pb-5'>
        <Container>
          <Row>
            <Col md={8} className="offset-md-2 col-sm-12 mb-4">
              <div className="main-title">How to Install BazTel eSIM in Android?</div>
              <p className="p-text">{dynamicData?.how_android?.value ?? ''}</p>
            </Col>
          </Row>
          <Row>
            {dynamicData?.androidPoints?.map((step: any, index: any) => {
              return <Col md={3}>
                <div className='phonediv'>
                  <img src={androidImages[index] ?? images.android1.src} alt='phn' />
                  <div className='phone-title'>{step?.key ?? ''}</div>
                  <p style={{ color: '#313131' }}>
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
        <CheckSupportModal
          show={showModal}
          handleClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}

export default Destination3;
