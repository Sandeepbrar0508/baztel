import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { UserComponent } from '@/types/userComponent';
import OrderSection from "@/components/common/OrderSection";
import BillingSection from "@/components/common/BillingSection";
import { RootState, AppDispatch } from "@/store/store";
import { getPackageDetail } from "@/store/actions/packageActions";
import Spinner from "react-bootstrap/Spinner";

const Index: UserComponent = () => {
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const { id: planId, orders: ordersQuery, package: packageQuery } = router.query; 
    const [selectedPlan, setSelectedPlan] = useState<any>(null);
    const [isEmailVerified, setIsEmailVerified] = useState<boolean>(false);
    const [email, setEmail] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true); // Loading state

    const packageData = useSelector(
        (state: RootState) => state.package.selectedPackage
    );

    const handleEmailVerified = useCallback((verifiedEmail: string) => {
        setEmail(verifiedEmail);
        setIsEmailVerified(true);
    }, []);

    useEffect(() => {
        setSelectedPlan(packageData);
    }, [packageData]);

    useEffect(() => {
        if (router.isReady) {
            if (planId) {
                dispatch(getPackageDetail(Number(planId)));
            }
            setLoading(false); 
        }
    }, [router.isReady, dispatch, planId]);
    const orders = ordersQuery ? Number(ordersQuery) : 1; 
    const packageType = packageQuery as string;

    return (
        <div>
            <div className='content mt-3'>
                <div className="card esimMain-content">
                    <div className="card-header border-0 bg-transparent mt-2">
                        <h3 className="card-title header-content">Top Up eSIM</h3>
                    </div>
                    <div className="card-body px-3 mt-0 mt-sm-2 px-md-5 table-tabbing userPayment-tabbing">
                        <div className="row">
                            <BillingSection onEmailVerified={handleEmailVerified} />
                            {loading ? ( // Show spinner while loading
                                <div className="text-center">
                                    <Spinner animation="border" />
                                </div>
                            ) : packageData ? (
                                <OrderSection
                                    packageData={selectedPlan} 
                                    orderCount={orders} 
                                    packageType={packageType} // Ensure this is passed correctly
                                />
                            ) : (
                                <div className="text-center">
                                    <p>No package data available.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

Index.useUserLayout = true;
export default Index;
