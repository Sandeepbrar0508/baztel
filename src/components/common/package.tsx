import { useRouter } from "next/router";
import Image from "next/image";
import { Container, Row, Col } from "react-bootstrap";
import images from "../../images/images";
import bgImage from "../../images/detail-card-bg.png";
import { getPackages } from "../../store/actions/packageActions";
import React, { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { debounce } from "lodash";
import PackageModal from "./packageModal"; 
import Spinner from "react-bootstrap/Spinner";

const Package = (props: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isNewSimPage, setIsNewSimPage] = useState<boolean>(true);
  const [plans, setPlans] = useState<any[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<any>(null); // State to manage the selected plan
  const [selectedCountry, setSelectedCountry] = useState<any>(null); // State to manage the selected plan
  const [showModal, setShowModal] = useState<boolean>(false); // State to manage modal visibility
  const countryCode = props.countryCode;
  const pageType = props.pageType;
  const destinationType= useSelector((state:RootState)=> state.country.selectedCountry)

  useEffect(() => {
    if (typeof countryCode !== "undefined") {
      dispatch(getPackages({ countryCode }));
    }
  }, [dispatch, countryCode]);
console.log(destinationType?.page_type,'destinationType');

  useEffect(() => {
    if (pageType !== "new-sim") {
      setIsNewSimPage(false);
    }
   
  }, [pageType]);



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
      debouncedSearch( "",countryCode);  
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

  const handleChoosePlan = (planId: any) => {
    const selected = plans.find((plan) => plan.id === planId);
    setSelectedPlan(selected);
    setSelectedCountry(country);
    setShowModal(true); 

  };

  return (
    <>
      <section className={`section-space choose-destination mt-5 destination-page ${isNewSimPage ? "cmncard-bg" : ""}`}>
        {!isNewSimPage ? (
         <img
            className="wave-img"
            style={{ width: "auto", height: "auto" }}
            src={images.Wave.src}
            alt="wave"
          />
        ) : null}
        <div className="container">
          <div className="row">
            <div className={`${isNewSimPage ? "text-center" : "col-md-8 offset-md-2 col-sm-12"}`}>
              <div className={`${isNewSimPage ? "main-title" : "detail-title"}`} style={{ fontSize: "32px" }}>Search data packs for other countries here</div>
              <div className={`enter-location ${isNewSimPage ? "w-75 m-auto mb-3 py-1" : ""}`}>
                <img
                  style={{ width: "auto", height: "auto" }}
                  src={images.Location.src}
                  alt="location"
                />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={handleSearchChange}
                  placeholder="Enter Country"
                />
                  <img
                    style={{ width: "auto", height: "auto", cursor: "pointer" }}
                    className="search-icon"
                    src={images.Search.src}
                    alt="search"
                  onClick={() => {
                    debouncedSearch(searchTerm, countryCode);
                    // setSearchTerm("");
                  }}  
                  />
              </div>
            </div>
          </div>
          <div className={`plan-sec ${isNewSimPage ? 'mt-4' : ''}`}>
            <div className="row">
              {plans?.length > 0 ? (
                plans?.map((plan, index) => (
                  <div
                    key={index}
                    className={`${isNewSimPage ? 'col-xl-4 col-lg-6' : 'col-lg-4'} col-md-6 col-sm-12 mb-5 pb-4 col-12`}
                  >
                    <div className="telecom-card">
                      <div className="detail-card cardDesigntext">
                        <div className="detail-card-after">
                          <img src={country?.flag} alt="img" className="h-100 w-100 object-fit-cover"/>
                        </div>
                        <h5>{country?.name}</h5>
                        <p>{plan.name}</p>
                        <ul>
                          <li>
                            <img
                              alt="network"
                              style={{ width: "auto", height: "auto" }}
                              src={images.DataImg.src}
                              className="me-2"
                            />
                            Data
                          </li>
                          <li>{plan.volume}</li>
                          <li>
                            <img
                              alt="network"
                              style={{ width: "auto", height: "auto" }}
                              src={images.ValidityImg.src}
                              className="me-2"
                            />
                            Validity
                          </li>
                          <li>
                            {plan.duration} {plan.durationUnit}
                          </li>
                        </ul>
                      </div>
                      {/* <div>
                        <img src={bgImage.src} alt="error" className=""/>
                      </div> */}
                      <button
                        className="card-btn"
                        onClick={() => handleChoosePlan(plan.id)}
                      >
                        {plan.plan_currency} ${plan.plan_price} - Buy Now
                      </button>
                    </div>
                  </div>
                ))
              ): loading ? (
                <div className="text-center">
                  <Spinner animation="border" />
                </div>
              )  : (
                <p>No plans available for this country.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Render the PackageModal and pass the selectedPlan and selectedCountry */}
      {showModal && (
        <PackageModal
          show={showModal}
          handleClose={() => setShowModal(false)}
          plan={selectedPlan}
          country={selectedCountry}
          pageType={pageType}
          packageType={packageType}
        />
      )}
    </>
  );
};

export default Package;
