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

const Destination4 = (props: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isNewSimPage, setIsNewSimPage] = useState<boolean>(true);
  const [plans, setPlans] = useState<any[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<any>(null); // State to manage the selected plan
  const [selectedCountry, setSelectedCountry] = useState<any>(null); // State to manage the selected plan
  const [showModal, setShowModal] = useState<boolean>(false); // State to manage modal visibility
  const [showMoreIndex, setShowMoreIndex] = useState<any>(null); // State to manage modal visibility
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
  console.log(showMoreIndex, 'showMoreIndex');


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
    ) : <>
      <section className='destination-banner mt-0' style={{ position: 'relative' }}>
        <div className='dest-fourth-banner-outer' style={{ position: 'relative', width: '100%' }}>
          <Image
            src={(!loading && country?.country_image) && `${process.env.NEXT_PUBLIC_BACKEND_URL + 'images/country/' + country?.country_image}`}
            alt="banner"
            className='dest-c-banner destination-four-banner'
            // fill
            width={1000}
            height={714}
          />
        </div>
        {/* <img className='dest-c-banner destination-four-banner' src={images.Destination4banner.src} alt='banner' /> */}
        <Container>
          <Row className='destination-absolute-row'>
            <Col md={6}>
              {/* <div className='d-title text-center'><img src={country?.flag} /><br />eSIM for {country?.name}</div>
              <p className='banner-p-text'>Get an eSIM card for {country?.name} and enjoy reliable and affordable internet access on your trip.</p> */}
            </Col>
            <Col md={6}>
              <div className='chooseplan-div esim-canada-div mt-0'>
                <div className='d-title text-center dec-f-size'><img src={country?.flag} /> eSIM for {country?.name}</div>
                <p className='choose-plan blue'>Choose Your Plan</p>
                <div className='v-plan-outer destination-c-plan fixed-plan-height'>
                  {plans?.length > 0 ? (
                    plans?.map((plan, index) => (
                      <div className='d-inline-block me-2' key={index} style={{ width: '48%' }}>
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
                            </li> :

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
                <p className='choose-plan-p'><i className="fa-solid fa-circle-exclamation"></i> Note: {dynamicData?.plan_notes ?? ''}</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section>
        <Container>
          <Row>
            <Col md={12}>
              <div className='chooseplan-div esim-canada-div border-none'>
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
              <div className="tabs-custom destination-three-tabs with-bg">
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
                              <Row className='mb-3'>
                                <Col md={3}>
                                  <div className='key-feature-left'>
                                    <i className="fa-solid fa-arrow-right-long long-arrow"></i>{title.trim()}:
                                  </div>
                                </Col>
                                <Col md={9}>
                                  <div className='key-feature-right'>
                                    {content}
                                  </div>
                                </Col>
                              </Row>)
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
      </section>


      <section className='section-space offer1-section' style={{ position: 'relative' }}>
        <img className='aboutwave1' style={{ width: "auto", height: "auto" }} src={images.Aboutwave1.src} alt='aboutwave1' />
        <img className='aboutwave2' style={{ width: "auto", height: "auto" }} src={images.Aboutwave2.src} alt='aboutwave2' />
        <div className='container-fluid'>
          <Row>
            <Col md={12} style={{ position: 'relative' }}>

              <img className='img-fluid' src={images.OfferPage4.src} alt='offerbanner' />
              {(typeof discount !== 'object' && discount) ? <div className='off-section dest-four-offer'>
                <h2 className='text-dark first-buy-text Baloofonts' style={{ display: 'block', marginBottom: '0px' }}>
                  <span>on your first buy </span>
                </h2>
                <span className='off-text-outline Protestfonts'>{discount}% off</span>
                {/* <h2 className='text-dark' style={{fontSize:56}}>{dynamicData?.banner_description ?? ''}</h2> */}
                <p className='text-dark fs-5 text-center poppins-font'>Promo Code: {dynamicData?.banner_code ?? ''}</p>
              </div> : <div className='off-section dest-four-offer'>
                <h2 className='text-dark first-buy-text' style={{ display: 'block', marginBottom: '10px' }}>
                  <span style={{ display: 'block', marginBottom: '10px' }}>No Discount available!</span>
                </h2>
              </div>}
            </Col>
          </Row>
        </div>
      </section>


      <section style={{ backgroundImage: `url(${images.Page4Advantages.src})` }} className='partnership-card section-space why-baztel advantage-partnership-div advantage3-div mt-0'>
        <div className="container-fluid">
          <Row style={{alignItems:'stretch'}}>
            {
              loading ? (
                <div className="text-center">
                  <Spinner animation="border" />
                </div>
              ) : <><Col md={3} className='align-self-center'>
                {/* <div className='h-100'> */}

                <div className="main-title">Advantage of eSIM</div>
                <p className="p-text">{dynamicData?.advantages_info?.value ?? ''}</p>
                {/* </div> */}
              </Col>

                {dynamicData?.advantages?.length ? dynamicData?.advantages?.map((advantage: any, index: number) => {
                  const classes = ['one', 'two', 'three']; // rotate through these
                  const imagesArray = [images.GrowIcon.src, images.Up1.src, images.Up2.src];
                  const appliedImage = imagesArray[index % imagesArray.length];
                  return <><Col md={3}>
                    <div className='about-div'>
                      <img style={{ width: "auto", height: "auto" }} src={advantage?.image_url || appliedImage} alt='about1' />
                      <div className='about-title1 fixed-height'>{advantage?.subtitle ?? ''}</div>
                      {advantage?.description?.length > 60 ? (index == showMoreIndex) ? <p>
                        {advantage?.description ?? ''}
                        <span className='read-more' onClick={() => setShowMoreIndex(null)}>Read Less</span>
                      </p> : <p>
                        {advantage?.description?.substring(0, 60) + '...'}
                        <span className='read-more' onClick={() => setShowMoreIndex(index)}>Read More</span>
                      </p> : <p>
                        {advantage?.description ?? ''}
                      </p>}
                    </div>
                  </Col></>
                }) : (
                  <p>Not Added Till.</p>
                )}</>}
          </Row>
        </div>
      </section>

      <section className="section-space height-equal" style={{ position: 'relative' }}>
        <Container>
          <Row>
            <Col md={8} className="offset-md-2 col-sm-12 mb-4">
              <div className="main-title">Benefit of BazTel eSIM</div>
              <p className="p-text">{dynamicData?.benefits_info?.value ?? ''}</p>
            </Col>
          </Row>
          <Row>
            {dynamicData?.benefits?.map((benefit: any, index: number) => {
              return <Col md={3}>
                <div className='about-div b-div purple'>
                  <img src={benefit?.image_url || images.Bd1.src} alt='bd1' />
                  <div className='about-title1'>{benefit?.subtitle ?? ''}</div>
                  <p className='mt-0'>
                    {benefit?.description ?? ''}
                  </p>
                </div>
              </Col>
            })}

          </Row>
        </Container>
      </section>

      <section className='partnership-card section-space pb-5 install-baztel-container' style={{ position: 'relative' }}>
        <Container>
          <div className="install-baztel-circle-tect">
            <div>
              <div className="main-title">How to Install BazTel eSIM in iPhone?</div>
              <p className="p-text">{dynamicData?.how_iphone?.value ?? ''}</p>
            </div>
          </div>
          <Row>
            <Col md={6}>
              <div className='phonediv text-left-phone-div'>
                <img style={{ width: 'auto' }} src={images.iphone1.src} alt='iphone' />
                <div className='content-d'>
                  <div className='phone-title text-white'>{dynamicData?.iphonePoints?.[0]?.key ?? ""}</div>
                  <p className='text-white'>
                    {dynamicData?.iphonePoints?.[0]?.value ?? ''}
                  </p>
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div className='phonediv text-left-phone-div right'>
                <div className='content-d'>
                  <div className='phone-title text-white text-right'>{dynamicData?.iphonePoints?.[1]?.key ?? ""}</div>
                  <p className='text-white text-right'>
                    {dynamicData?.iphonePoints?.[1]?.value ?? ""}
                  </p>
                </div>
                <img style={{ width: 'auto' }} src={images.iphone2.src} alt='iphone2' />
              </div>
            </Col>
          </Row>
          <Row className='mt-5 custom-margin'>
            <Col md={6}>
              <div className='phonediv text-left-phone-div bottom'>
                <img style={{ width: 'auto' }} src={images.iphone3.src} alt='iphone3' />
                <div className='content-d'>
                  <div className='phone-title text-white'>{dynamicData?.iphonePoints?.[2]?.key ?? ""}</div>
                  <p className='text-white'>
                    {dynamicData?.iphonePoints?.[2]?.value ?? ""}
                  </p>
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div className='phonediv text-left-phone-div bottom right'>
                <div className='content-d'>
                  <div className='phone-title text-white text-right'>{dynamicData?.iphonePoints?.[0]?.key ?? ""}</div>
                  <p className='text-white text-right'>
                    {dynamicData?.iphonePoints?.[0]?.value ?? ""}
                  </p>
                </div>
                <img style={{ width: 'auto' }} src={images.iphone4.src} alt='iphone4' />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className='partnership-card section-space advantage-partnership-div pb-0 bg-color'>
        <img className='aboutwave1 aboutwaveimg' style={{ width: "auto", height: "auto" }} src={images.Aboutwave1.src} alt='aboutwave1' />
        <Container>
          <Row>
            <Col md={12} className="col-sm-12 mb-4 text-left">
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

      <section className='partnership-card section-space advantage-partnership-div pb-custom' style={{ position: 'relative' }}>
        <img className='aboutwave1' style={{ width: "35%", height: "auto", top: "inherit", bottom: "0px" }} src={images.Aboutwave1.src} alt='aboutwave1' />
        <img className='aboutwave2' style={{ width: "35%", height: "auto", transform: "rotate(35deg)", bottom: "10%" }} src={images.Aboutwave2.src} alt='aboutwave2' />
        <Container>
          <Row>
            <Col md={8} className="offset-md-2 col-sm-12 mb-4">
              <div className="main-title">Why Choose an ESIM for {country?.name}</div>
              <p className="p-text">{dynamicData?.choose_info?.value ?? ''}</p>
            </Col>
          </Row>
          <Row>
            {
              loading ? (
                <div className="text-center">
                  <Spinner animation="border" />
                </div>
              ) : dynamicData?.choosePoints?.length ? dynamicData?.choosePoints?.map((choosePoint: any, index: any) => {
                return index % 2 == 0 ? <Col md={6}>
                  <div className='why-choose-esim-div'>
                    <div className="circle"></div>
                    <div className='esim-div'>
                      <img src={images.Esim3.src} alt='esim3' />
                    </div>
                    <div className='about-div esim1-div'>
                      {/* <div className='trip-title'>Your Trip to France Starts</div> */}
                      <div className='sim-title'>{choosePoint?.subtitle}</div>
                      <p className='sim-p'>
                        {choosePoint?.description}
                      </p>
                    </div>
                  </div>
                </Col> :
                  <Col md={6}>
                    <div className='why-choose-esim-div why-esim-choose'>
                      <div className="circle"></div>
                      <div className='esim-div'>
                        <img src={images.Esim4.src} alt='esim4' />
                      </div>
                      <div className='about-div esim1-div'>
                        {/* <div className='trip-title'>Your Trip to France Starts</div> */}
                        <div className='sim-title'>{choosePoint?.subtitle}</div>
                        <p className='sim-p'>
                          {choosePoint?.description}   </p>
                      </div>
                    </div>
                  </Col>
              }) : (
                <p>Not Added Till.</p>
              )}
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

export default Destination4;
