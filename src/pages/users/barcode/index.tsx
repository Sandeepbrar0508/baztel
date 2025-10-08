import React, { useEffect, useState } from 'react';
import { UserComponent } from '@/types/userComponent';
import images from '@/images/images';
import Image from 'next/image';
import { useDispatch } from "react-redux";
import { useRouter } from "next/router";
import { orderSim, orderedSimInfo } from '@/store/actions/packageActions';
import { AppDispatch } from "@/store/store";
import Spinner from 'react-bootstrap/Spinner';

const Index: UserComponent = () => {
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();

    const [loading, setLoading] = useState(true);
    // const [orderNo, setOrderNo] = useState<number | null>(null);
    const [orderResponse, setOrderResponse] = useState<any>(null);
    const [orderInfoResponse, setOrderInfoResponse] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        orderSimHandler();  
    }, []);

    const orderSimHandler = async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await dispatch(orderSim());
            if (response?.orderNo) {
                setOrderResponse(response);
                orderedSimInfoHandler(response.orderNo);
            } else {
                setError('No order number returned. Please try again.');
            }
        } catch (err) {
            setError('Failed to activate SIM. Please try again.');
        } finally {
            // setLoading(false);
        }
    };

    const orderedSimInfoHandler = async (orderNo: any) => {

        setLoading(true);
        setError(null);

        try {
            const response = await dispatch(orderedSimInfo(orderNo));
            if(response){
                setOrderInfoResponse(response);
            }
        } catch (err) {
            console.error('Error activating SIM:', err);
            setError('Failed to activate SIM. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const renderLoader = () => (
        <div className="loader-overlay">
            <Spinner
                animation="border"
                role="status"
                style={{ borderColor: '#8c82fc', borderTopColor: 'transparent' }}
            >
                <span className="visually-hidden">Loading...</span>
            </Spinner>
        </div>
    );

    const renderError = () => {
        return (
            <div className='content mt-3'>
                <div className="card esimMain-content">
                    <div className="card-header border-0 bg-transparent mt-2">
                        <h3 className="card-title header-content">Activate eSIM</h3>
                    </div>
                    <div className="common-card-dashboard m-3">
                        <div className="activate-content">
                            <img src={images.ActivateEsim.src} alt='img'/>
                            <h2>Your eSIM activation is In Progess</h2>
                            <p>Please wait for a few minutes</p>
                            <button className='table-btn' onClick={orderSimHandler}>Try Again</button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };
    

    const renderQRCode = () => {
        if (!orderInfoResponse|| (Array.isArray(orderInfoResponse) && orderInfoResponse.length === 0)) {
            return <>
             <div className="common-card-dashboard m-3">
             <div className="activate-content">
                <img src={images.ActivateEsim.src} alt='img'/>
                <p className='text-danger'>
                    No Sim to Activate..
                </p>;
            </div>
            </div>
            </>
        }
    
        return (
            <iframe
                src={orderInfoResponse?.shortUrl}
                title="QR Code"
                width="500"
                height="800"
                style={{ border: 'none' }}
            />
        );
    };

    return (
        <div>
            <div className='content mt-3'>
                <div className="card esimMain-content">
                    <div className="card-header border-0 bg-transparent mt-2">
                        <h3 className="card-title header-content">New eSIM</h3>
                    </div>
                    <div className="card-body scanner-content ">
                        {loading ? renderLoader() : orderInfoResponse ? renderQRCode() : renderError()}
                    </div>
                </div>
            </div>
        </div>
    );
};

Index.useUserLayout = true;
export default Index;
