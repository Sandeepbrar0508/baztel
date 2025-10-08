import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import images from "../../images/images";
import Image from "next/image";
import { RootState, AppDispatch } from "@/store/store";
import OrderSection from "@/components/common/OrderSection";
import BillingSection from "@/components/common/BillingSection";
import { getPackageDetail } from "@/store/actions/packageActions";
import { useStripe, Elements,useElements, } from '@stripe/react-stripe-js';
import { loadStripe } from "@stripe/stripe-js";

const stripePublicKey = process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY || "";
const stripePromise = loadStripe(stripePublicKey);

const OrderSummary: React.FC = () => {
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const { id: planId, orders: ordersQuery, package: packageQuery } = router.query; 
    const [selectedPlan, setSelectedPlan] = useState<any>(null);
    const [isEmailVerified, setIsEmailVerified] = useState<boolean>(false);
    const [email, setEmail] = useState<string>("");

    const packageData = useSelector(
        (state: RootState) => state.package.selectedPackage
    );

    const handleEmailVerified = (verifiedEmail: string) => {
        setEmail(verifiedEmail);
        setIsEmailVerified(true);
    };

    useEffect(() => {
        setSelectedPlan(packageData);
    }, [packageData]);


    useEffect(() => {
        if (router.isReady) {
            if (planId) {
                dispatch(getPackageDetail(Number(planId)));
            }
        }
    }, [router.isReady, dispatch, planId]);

    const orders = ordersQuery ? Number(ordersQuery) : 1;
    const packageType = packageQuery as string; // Directly assign as string, since you know it's a string
    return (
        <>
            <section className="banner-section inner-page-banner">
                <img
                    className="footer-wave"
                    src={images.Footerwave.src}
                    alt="footer-wave"
                />
                <div className="container">
                    <div className="row">
                        <div className="col-md-10 offset-md-1 col-sm-12">
                            <h1 className="banner-title inner-banner-title">Review & Pay</h1>
                        </div>
                    </div>
                </div>
            </section>
            <section className="ordersummary-sec">
                <div className="container">
                    <div className="ordersummary-content">
                        <div className="row">
                            <BillingSection onEmailVerified={handleEmailVerified} />
                            {packageData ? (
                                 <Elements stripe={stripePromise}>

                                     <OrderSection
                                         packageData={selectedPlan}
                                         orderCount={orders} 
                                         packageType={packageType} 
                                     />
                                 </Elements>
                            ) : (
                                <p>Loading order details...</p>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default OrderSummary;
