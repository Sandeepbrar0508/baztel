import images from '../../images/images';
import Image from "next/image";
import React, { useState } from "react";
import Modal from 'react-bootstrap/Modal';
import Carousel from 'react-bootstrap/Carousel';
import { useRouter } from 'next/router';
import Link from 'next/link';

interface Country {
    id: number;
    name: string;
    flag: string;
}

interface Operator {
    operatorName: string;
    networkType: string;
}

interface LocationNetwork {
    locationName: string;
    locationLogo: string;
    operatorList: Operator[];
}

interface TopUps {
    id: number;
    name: string;
    volume: string;
    speed: string;
    duration: string;
    durationUnit: string;
    markup_retail_price: number;
    markup_retail_price_aud: number;
    plan_currency: string;
    plan_price: number;
}

interface Plan {
    id: number;
    volume: string;
    speed: string;
    duration: string;
    durationUnit: string;
    plan_duration_type: string;
    markup_retail_price_aud: number;
    markup_retail_price: number;
    plan_currency: string;
    plan_price: number;
    supported_countries: Country[];
    location_network_list: LocationNetwork[];
    topUps: TopUps[];
}

interface PackageModalProps {
    show: boolean;
    handleClose: () => void;
    plan: Plan;
    country: Country;
    pageType?: string;
    packageType?: string;
}

const chunkArray = (array: any[], chunkSize: number) => {
    const results = [];
    for (let i = 0; i < array.length; i += chunkSize) {
        results.push(array.slice(i, i + chunkSize));
    }
    return results;
};

const PackageModal: React.FC<PackageModalProps> = ({ show, handleClose, plan, country, pageType, packageType }) => {
    const [count, setCount] = useState(1); // Default count is set to 1
    const topUpsChunks = chunkArray(plan?.topUps || [], 2);
    const router = useRouter();
    const handleBuyNow = () => {
        const planId = plan.id;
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

    return (
        <Modal
            show={show}
            onHide={handleClose}
            size="lg"
            aria-labelledby="example-modal-sizes-title-lg"
            className='buy-now-detail'
        >
            <div className="buy-now">
                <Modal.Header closeButton>
                    <h5 className="modal-title">{country?.name}</h5>
                </Modal.Header>
                <div className="buy-now-content">
                    <div className="row">
                        <div className='col-lg-6 col-md-12 col-sm-12'>
                            <div className="modal-telecom-card">
                                <div className='buyNow-frontimg'>
                                    <img alt={`${country.name} flag`} src={country.flag} />
                                </div>
                                <div className="modal-detail-card ">
                                    <h5>{country?.name}</h5>
                                </div>
                            </div>
                        </div>
                        <div className='col-lg-6 col-md-12 col-sm-12'>
                            <div className="modal-left-content">
                                <ul>
                                    <li>
                                        <img
                                            alt="Coverage"
                                            style={{ width: "auto", height: "auto" }}
                                            src={images.Coverage.src}
                                            className='me-3'
                                        />
                                        Coverage
                                    </li>
                                    <li className='text-end'>{country?.name}</li>
                                    <li>
                                        <img
                                            alt="Data"
                                            style={{ width: "auto", height: "auto" }}
                                            src={images.DataImg.src}
                                            className='me-3'
                                        />
                                        Data
                                    </li>
                                    <li className='text-end'>{plan?.volume}</li>
                                    <li>
                                        <img
                                            alt="Validity"
                                            style={{ width: "auto", height: "auto" }}
                                            src={images.ValidityImg.src}
                                            className='me-3'
                                        />
                                        Validity
                                    </li>
                                    <li className='text-end'>{plan?.duration} {plan?.durationUnit}</li>
                                    <li>
                                        <img
                                            alt="Price"
                                            style={{ width: "auto", height: "auto" }}
                                            src={images.PriceTag.src}
                                            className='me-3'
                                        />
                                        Price
                                    </li>
                                    <li className='text-end'>{plan?.plan_currency} ${plan?.plan_price}</li>
                                    <li className='mb-0'>
                                        {plan && plan?.plan_duration_type === "Daily" && (
                                            <div className="count-controls">
                                                <button className="count-button" onClick={decrementCount}>-</button>
                                                <span className="count-display">{count}</span>
                                                <button className="count-button" onClick={incrementCount}>+</button>
                                            </div>
                                        )}

                                    </li>
                                    <li className='text-end mb-0'>
                                        <button id='neonShadow' className='modal-highlight-btn' onClick={handleBuyNow}>
                                            {plan?.plan_currency} ${(plan?.plan_price * count).toFixed(2)} - Buy Now
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Modal.Body>
                <div className="buy-now-body">
                    {plan?.topUps?.length > 0 && (
                        <>
                            <h4 className='modal-main-heading mb-4'>Available Top-Up Packages ({plan?.topUps?.length})</h4>
                            <Carousel className='mb-4' controls={false}>
                                {topUpsChunks?.length > 0 ? (
                                    topUpsChunks?.map((topUpChunk, index) => (
                                        <Carousel.Item key={index}>
                                            <div className="row gy-5 mx-0 py-2 pb-5 mb-4">
                                                {topUpChunk.map((topup: TopUps, idx: number) => (
                                                    <div className="col-lg-6 px-1 col-md-12 col-sm-12" key={idx}>
                                                        <div className="telecom-card">
                                                            <div className="detail-card cardDesigntext">
                                                                <h5>{topup?.name}</h5>
                                                                <ul>
                                                                    <li>
                                                                        <img
                                                                            alt="Data"
                                                                            style={{ width: "auto", height: "auto" }}
                                                                            src={images.DataImg.src}
                                                                            className='me-3'
                                                                        />
                                                                        Data
                                                                    </li>
                                                                    <li>{topup?.volume}</li>
                                                                    <li>
                                                                        <img
                                                                            alt="Validity"
                                                                            style={{ width: "auto", height: "auto" }}
                                                                            src={images.ValidityImg.src}
                                                                            className='me-3'
                                                                        />
                                                                        Validity
                                                                    </li>
                                                                    <li>{topup?.duration} {topup?.durationUnit}</li>
                                                                </ul>
                                                            </div>
                                                            <button
                                                                className="card-btn"
                                                            >
                                                                {topup.plan_currency} ${topup.plan_price} - Buy Now
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </Carousel.Item>
                                    ))
                                ) : (
                                    <></>
                                )}
                            </Carousel>
                        </>
                    )}
                    <h4 className='modal-main-heading mb-4'>Supported Countries</h4>
                    <div className={(plan.supported_countries.length > 1) ? 'supported-country' : 'supported-country-single'}>
                        {plan?.supported_countries && plan.supported_countries.length > 0 ? (
                            plan.supported_countries.map((cntry: Country) => (
                                <div key={cntry.id} className='supported-country-content'>
                                    <span>{cntry.name}</span>
                                    <img alt={`${cntry.name} flag`} src={cntry.flag} />
                                </div>
                            ))
                        ) : (
                            <div key={country.id} className='supported-country-content'>
                                <span>{country.name}</span>
                                <img alt={`${country.name} flag`} src={country.flag} />
                            </div>
                        )}
                    </div>
                    <h4 className='modal-main-heading mb-4 mt-5'>Additional Information</h4>
                    <div className="additional-info">
                        <div className="modal-left-content modal-bottom-content">
                            <ul>
                                <li className='text-dark'>
                                    <img
                                        alt="Network"
                                        style={{ width: "auto", height: "auto" }}
                                        src={images.Network.src}
                                        className='me-3'
                                    />
                                    Network
                                </li>
                                <li className='text-dark networkData h-auto'>
                                    {plan?.location_network_list.map((location, index) => (
                                        <span key={index}>
                                            {location.operatorList.map((operator, i) => (
                                                <span key={i}>
                                                    {operator.operatorName} ({operator.networkType}){i !== location.operatorList.length - 1 ? ', ' : ''}
                                                </span>
                                            ))}
                                        </span>
                                    ))}

                                </li>
                                <li className='text-dark'>
                                    <img
                                        alt="Plan Type"
                                        style={{ width: "auto", height: "auto" }}
                                        src={images.PlanType.src}
                                        className='me-3'
                                    />
                                    Plan Type
                                </li>
                                <li className='text-dark'>Data Only</li>
                                <li className='text-dark'>
                                    <img
                                        alt="Top Up"
                                        style={{ width: "auto", height: "auto" }}
                                        src={images.TopUp.src}
                                        className='me-3'
                                    />
                                    Top Up
                                </li>
                                <li className='text-dark'>Available</li>
                                <li className='mb-0 text-dark'>
                                    <img
                                        alt="Connectivity"
                                        style={{ width: "auto", height: "auto" }}
                                        src={images.Connectivity.src}
                                        className='me-3'
                                    />
                                    Connectivity
                                </li>
                                <li className='mb-0 text-dark'>{plan?.speed}</li>
                                <li className='mb-0 text-dark'>
                                    <img
                                        alt="Activation Policy"
                                        style={{ width: "auto", height: "auto" }}
                                        src={images.ActivationPolicy.src}
                                        className='me-3'
                                    />
                                    Activation Policy
                                </li>
                                <li className='mb-0 text-dark'>Upon first connection with supported networks</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Modal.Body>
        </Modal>
    );
}

export default PackageModal;
