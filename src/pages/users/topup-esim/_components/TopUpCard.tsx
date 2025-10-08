import images from '@/images/images'
import Image from 'next/image'
import React from 'react'
import { Col, Row } from 'react-bootstrap'
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTopUpPackages } from "@/store/actions/packageActions";
import Spinner from "react-bootstrap/Spinner";
import { RootState, AppDispatch } from "@/store/store";
import { useRouter } from "next/router";
import { debounce } from "lodash"
import PackageModal from '@/components/common/packageModal';


interface TopUpCardProps {
    searchTerm: string; // Add the searchTerm prop
}
const TopUpCard: React.FC<TopUpCardProps> = ({ searchTerm }) => {

    const [limit, setLimit] = useState<number>(10);
    const [isPopular, setIsPopular] = useState<number>(0);
    const [selectedTopUp, setSelectedTopUp] = useState<any>(null);
    const [selectedCountry, setSelectedCountry] = useState<any>(null);
    const [showModal, setShowModal] = useState<boolean>(false);
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();



    useEffect(() => {
        dispatch(getTopUpPackages({ search: searchTerm, limit, is_popular: isPopular }));
    }, [limit, isPopular, searchTerm]);

    // const debouncedSearch = useCallback(
    // debounce((value: string) => {
    //     dispatch(getTopUpPackages({ search: value, limit, is_popular: isPopular }));
    // }, 300),
    // [limit, isPopular, dispatch]
    // );

    // const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     setSearchTerm(e.target.value);
    //     debouncedSearch(e.target.value); // Call the debounced search function
    //   };

    // const handleSearchClick = () => {
    //     dispatch(
    //         getTopUpPackages({ search: searchTerm, limit, is_popular: isPopular })
    //     );
    // };


    const topUps = useSelector((state: RootState) => state.package.topUpPackages);
    const loading = useSelector((state: RootState) => state.package.loading);
    const packageType = useSelector((state: RootState) => state.package.packageType);

    const handleChoosePlan = (topUpId: any, country: any) => {
        const selected = topUps.find((topUp) => topUp.id === topUpId);
        setSelectedTopUp(selected);
        setSelectedCountry(country);
        setShowModal(true);

    };


    return (
        <>
            <>
                {topUps?.length > 0 ? (
                    <Row>
                        {topUps?.map((topUp, index) => (
                            <Col md={6} xl={4} style={{ marginBottom: "50px" }} key={index}>
                                <div className="telecom-card">
                                    <div className="detail-card cardDesigntext">
                                        <div className="detail-card-after">
                                            <img src={topUp?.country?.flag} alt="img" className='h-100 w-100 object-fit-cover' />
                                        </div>
                                        <h5>
                                            {topUp?.name}
                                        </h5>
                                        <ul>
                                            <li><img alt="network" style={{ width: "auto", height: "auto" }} src={images.DataImg.src} className='me-3' />Data</li>
                                            <li>{topUp?.volume}</li>
                                            <li><img alt="network" style={{ width: "auto", height: "auto" }} src={topUp?.country?.flag} className='me-3' />Validity</li>
                                            <li>{topUp?.duration} {topUp?.durationUnit}</li>
                                        </ul>
                                    </div>
                                    <button className='card-btn' onClick={() => handleChoosePlan(topUp?.id, topUp?.country)}>
                                        {topUp?.plan_currency} ${topUp?.plan_price} - Buy Now
                                    </button>
                                </div>
                            </Col>
                        ))}
                    </Row>
                ) : loading ? (
                    <div className="position-absolute d-flex align-items-center justify-content-center" style={{inset:0}}>
                        <Spinner
                            animation="border"
                            role="status"
                            style={{ borderColor: '#8c82fc', borderTopColor: 'transparent' }}
                        >
                            <span className="visually-hidden">Loading...</span>
                        </Spinner>
                    </div>
                 ) : (
                    <div className="text-center h-100 d-flex flex-column justify-content-center align-items-center p-3">
                        <img className="h-auto" src={images.NoTopUp.src} alt="no-topup-found" />
                    </div>
                )} 
            </>
            {showModal && (
                <PackageModal
                    show={showModal}
                    handleClose={() => setShowModal(false)}
                    plan={selectedTopUp}
                    country={selectedCountry}
                    pageType={'top-up'}
                    packageType={'top-up'}
                />
            )}
        </>
    )
}

export default TopUpCard;