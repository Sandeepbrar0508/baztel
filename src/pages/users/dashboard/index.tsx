import React from 'react';
import images from '@/images/images';
import Image from "next/image"; 
import { UserComponent } from '@/types/userComponent';
import DashboardStats from './_components/DashboardStats';
import DashboardLeftContent from './_components/DashboardLeftContent';
import DashboardRightTable from './_components/DashboardRightTable';
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";
import useActiveSimDetail from '@/hocks/useActiveSimDetail';
import Spinner from "react-bootstrap/Spinner";
import Link from 'next/link';

const Index: UserComponent = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { activeEsim, loading } = useActiveSimDetail();
  const esimData = activeEsim && !Array.isArray(activeEsim) ? activeEsim : null;

  const renderContent = () => {
    // 1. Show loading spinner while data is being fetched
    if (loading) {
      return (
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
    }
  
    // 2. Once data is loaded, show either "No eSIM" or the actual data
    if (!esimData || (Array.isArray(esimData) && esimData.length === 0)) {
      return (
        <div className="text-center noEsimFound">
          <img className="" src={images.NoData.src} alt="no-data-found" />
          <p>No Sim Purchased</p>
          <Link href="/users/add-new-sim">
            <button type="button" className="text-center table-btn">Buy Now</button>
          </Link>
        </div>
      );
    }
  
    // 3. If esimData is valid, show the actual content
    return (
      <>
        <DashboardStats esim={esimData} />
        <div className="row">
          <div className="col-md-12 col-lg-4">
            {esimData?.packageList && esimData?.packageList.length > 0 ? (
              <DashboardLeftContent packageList={esimData?.packageList} />
            ) : (
              <div>
                <p>No active Pack Found</p>
                <Link href="/purchase">
                  <button type="button" className="btn btn-primary mt-3">Activate Now</button>
                </Link>
              </div>
            )}
          </div>
          <div className="col-md-12 col-lg-8">
            <DashboardRightTable esim={esimData} />
          </div>
        </div>
      </>
    );
  };
  
  

  return (
    <div>
      <div className='content mt-3'>
        <div className="card esimMain-content">
          <div className="card-header border-0 bg-transparent mt-2">
            <h3 className="card-title header-content">Dashboard</h3>
          </div>
          <div className='dashboardStats-sec'>
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

Index.useUserLayout = true;

export default Index;
