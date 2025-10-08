import images from "../../images/images";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { useDispatch, useSelector } from "react-redux";
import { getCountries } from "../../store/actions/countryActions";
import { setSelectedCountry } from '@/store/slices/countrySlice';
import Spinner from "react-bootstrap/Spinner";
import { RootState, AppDispatch } from "../../store/store";
import { useRouter } from "next/router";
import { debounce } from "lodash"
import { Button } from "react-bootstrap";
interface DestinationSearchProps {
  pageType: string;
}

export default function DestinationSearch({
  pageType,
}: DestinationSearchProps) {
  const [isHomePage, setIsHomePage] = useState<boolean>(false);
  const [isNewSimPage, setIsNewSimPage] = useState<boolean>(false);
  const [limit, setLimit] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isPopular, setIsPopular] = useState<number>(0);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  useEffect(() => {
    if (pageType == "home") {
      setIsHomePage(true);
      setLimit(9);
      setIsPopular(1);
    } else if (pageType == "new-sim") {
      setIsNewSimPage(true);
    }
    // else {
    //   setIsHomePage(false);
    //   setLimit(0);
    // }
  }, [pageType]);

    // Make an API call on page load (initial fetch)
    useEffect(() => {
      dispatch(getCountries({ search: "", limit, is_popular: isPopular }));
    }, [limit, isPopular, dispatch]);
  
    // Debounced function to call the API for search
    const debouncedSearch = useCallback(
      debounce((value: string) => {
        dispatch(getCountries({ search: value, limit, is_popular: isPopular }));
      }, 300),
      [limit, isPopular, dispatch]
    );
  
    // Handle input change
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchTerm(e.target.value);
      debouncedSearch(e.target.value); // Call the debounced search function
    };
  
    const handleSearchClick = () => {
      dispatch(
        getCountries({ search: searchTerm, limit, is_popular: isPopular })
      );
    };
  
    const handlePackage = (country: any) => {
      const countrySlug = country.slug
      dispatch(setSelectedCountry(country));
      localStorage.setItem("selectedCountry", JSON.stringify(country));
      if(isNewSimPage ){
        router.push({
          pathname: `/users/add-sim-detail/${countrySlug}`,
        });
      }else{
        router.push({
          pathname: `/esim-plans/${countrySlug}`,
        });
      }
    };
  
    // const convertToEsimSlug = (name: string) => {
    //   return `esim-${name
    //     .toLowerCase()
    //     .replace(/\s+/g, '-')           // Replace spaces with hyphens
    //     .replace(/[^\w-]+/g, '')        // Remove non-alphanumeric characters except hyphens
    //   }`;
    // };


  const countries = useSelector((state: RootState) => state.country.countries);
  const regional = useSelector((state: RootState) => state.country.regional);
  const global = useSelector((state: RootState) => state.country.global);
  const loading = useSelector((state: RootState) => state.country.loading);

  return (
    <section
      className={`section-space choose-destination ${
        isHomePage ? "" : "destination-page cmncard-bg"
      }`}
    >
    {!isNewSimPage ? (
          <img
            className="wave-img"
            src={images.Wave.src}
            style={{ height: "auto" }}
            alt="wave"
        />
    ) : null}
      <div className="container">
        <Row>
          <Col md={8} className="offset-md-2 text-center">
            {isNewSimPage ? (
                <div className='main-title' style={{ fontSize: "32px" }}>Unleash the Power of Connectivity</div>
              ) : (
                <div className="main-title">Choose your destination</div>
            )}
            <p className="p-text">Explore the best global eSIM and flexible eSIM data plans for your trip.</p>
            <div className="enter-location">
              <img
                src={images.Location.src}
                style={{ height: "auto" }}
                alt="location"
              />
              <input
                type="text"
                placeholder="Enter Country"
                value={searchTerm}
                onChange={handleSearchChange}
              />
              <a onClick={handleSearchClick}>
                <img
                  src={images.Search.src}
                  style={{ height: "auto" }}
                  alt="search"
                />
              </a>
            </div>
          </Col>
        </Row>
        <Row>
          <Col md={12}>
            {/* <Button className='freeSim-button'><img src={images.Dance.src} />How to Get your free eSIM</Button> */}
            <div className="tabs-custom">
              <Tabs
                defaultActiveKey="Local eSIM"
                id="uncontrolled-tab-example"
                className="mb-3"
              >
                <Tab eventKey="Local eSIM" title="Local eSIM">
                  <div className="mega-menu-ul-outer">
                    <ul className="mega-menu-ul destination-ul">
                      <Row>
                        {countries.length > 0 ? (
                          <>
                            {countries.map((country, index) => (
                              <Col md={6} lg={4} sm={12} key={index}>
                                <li>
                                  <a
                                    className="cursar"
                                    onClick={() => handlePackage(country)}
                                  >
                                    <span>
                                      <img src={country.flag} alt="dicon1" />
                                      {country.name}
                                    </span>
                                    <i className="fa-solid fa-chevron-right"></i>
                                  </a>
                                </li>
                              </Col>
                            ))}
                          </>
                        ) : loading ? (
                          <div className="text-center">
                            <Spinner animation="border" />
                          </div>
                        ) : (
                          <p>No countries available.</p>
                        )}
                      </Row>
                    </ul>
                  </div>
                </Tab>

                <Tab eventKey="Regional eSIM" title="Regional eSIM">
                  <Row>
                    {regional.length > 0 ? (
                      <>
                        {regional.map((region, index) => (
                          <Col md={4} key={index}>
                            <div className="mega-menu-ul-outer">
                              <ul className="mega-menu-ul destination-ul m-0">
                                <li>
                                  <a
                                    className="cursar"
                                    onClick={() => handlePackage(region)}
                                  >
                                    <span>
                                      <img src={region.flag} alt="regional" />{" "}
                                      {region.name}
                                    </span>
                                    <i className="fa-solid fa-chevron-right"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </Col>
                        ))}
                      </>
                    ) : loading ? (
                      <div className="text-center">
                        <Spinner animation="border" />
                      </div>
                    ) : (
                      <p>No region available.</p>
                    )}
                  </Row>
                </Tab>

                <Tab eventKey="Global eSIM" title="Global eSIM">
                  <Row>
                    <Col md={4}>
                      <div className="mega-menu-ul-outer">
                        <ul className="mega-menu-ul destination-ul "></ul>
                      </div>
                    </Col>

                    {global.length > 0 ? (
                      <>
                        {global.map((global, index) => (
                          <Col md={4} key={index}>
                            <div className="mega-menu-ul-outer">
                              <ul className="mega-menu-ul destination-ul m-0">
                                <li>
                                  <a
                                    className="cursar"
                                    onClick={() => handlePackage(global)}
                                  >
                                    <span>
                                      <img src={global.flag} alt="regional" />{" "}
                                      {global.name}
                                    </span>
                                    <i className="fa-solid fa-chevron-right"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </Col>
                        ))}
                      </>
                    ) : loading ? (
                      <div className="text-center">
                        <Spinner animation="border" />
                      </div>
                    ) : (
                      <p>No global available.</p>
                    )}
                    <Col md={4}>
                      <div className="mega-menu-ul-outer">
                        <ul className="mega-menu-ul destination-ul"></ul>
                      </div>
                    </Col>
                  </Row>
                </Tab>
              </Tabs>
              {isHomePage && (
                <div className="view-country-btn-div">
                  <Link className="login-btn view-btn" href="/all-destination">
                    {/* View All Countries */}
                    View All Countries
                  </Link>
                </div>
              )}
            </div>
          </Col>
        </Row>
      </div>
    </section>
  );
}
