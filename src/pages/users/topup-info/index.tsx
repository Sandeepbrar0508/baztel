import React from 'react';
import { UserComponent } from '@/types/userComponent';
import { useCallback, useEffect, useState } from "react";
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { Col, Row } from 'react-bootstrap';
import Image from 'next/image';
import images from '@/images/images';
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";
import { activateTopUp } from "@/store/actions/packageActions";

const Index: UserComponent = () => {
    const dispatch = useDispatch<AppDispatch>();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [plan, setTopPlan] = useState<any>(null);
    const [topUpResponse, setTopUpResponse] = useState<any>(null);

    useEffect(() => {
        ordeTopUpHandler();  
    }, []);

    const ordeTopUpHandler = async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await dispatch(activateTopUp());
            setTopUpResponse(response);
            setTopPlan(response.plan);

        } catch (err) {
            setError('Failed to activate SIM. Please try again.');
        } finally {
            setLoading(false);
        }
    };


    return (
        <div>
            <div className='content mt-3'>
                <div className="card esimMain-content">
                    <div className="buy-now">
                        <h5 className="modal-title">{plan?.name}</h5>
                        <div className="buy-now-content">
                            <div className="row">
                                <div className='col-lg-6 col-md-12 col-sm-12'>
                                    <div className="modal-telecom-card">
                                        <div className='buyNow-frontimg'>
                                            {/* <img alt={`${country.name} flag`} src={country.flag} /> */}
                                        </div>
                                        <div className="modal-detail-card ">
                                            {/* <h5>{country?.name}</h5> */}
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
                                            <li className='text-end'></li>
                                            <li>
                                                <img
                                                    alt="Data"
                                                    style={{ width: "auto", height: "auto" }}
                                                    src={images.DataImg.src}
                                                    className='me-3'
                                                />
                                                Data
                                            </li>
                                            <li className='text-end'>{topUpResponse?.orderUsage}</li>
                                            <li>
                                                <img
                                                    alt="Validity"
                                                    style={{ width: "auto", height: "auto" }}
                                                    src={images.ValidityImg.src}
                                                    className='me-3'
                                                />
                                                Validity
                                            </li>
                                            <li className='text-end'>{topUpResponse?.totalDuration} Days</li>
                                            <li>
                                                <img
                                                    alt="Price"
                                                    style={{ width: "auto", height: "auto" }}
                                                    src={images.DataImg.src}
                                                    className='me-3'
                                                />
                                                Total Data
                                            </li>
                                            <li className='text-end'>{topUpResponse?.totalVolume}</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="buy-now-body">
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
                                {/* <li className='text-dark'>
                                    {plan?.location_network_list?.map((location, index) => (
                                        <span key={index}>
                                            {location.operatorList.map((operator, i) => (
                                                <span key={i}>
                                                    {operator.operatorName} ({operator.networkType}){i !== location.operatorList.length - 1 ? ', ' : ''}
                                                </span>
                                            ))}
                                        </span>
                                    ))}

                                </li> */}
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
                </div>
            </div>
        </div>
    );
};

// Set the custom property
Index.useUserLayout = true;

export default Index;
