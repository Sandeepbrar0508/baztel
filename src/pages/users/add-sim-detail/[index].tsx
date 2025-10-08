import React, { useState, useEffect } from 'react';
import { UserComponent } from '@/types/userComponent';
import { useRouter } from 'next/router';
import { useSelector } from 'react-redux';
import { RootState,AppDispatch } from '@/store/store';

import Package from '@/components/common/package';
import PackageModal from '@/components/common/packageModal';
import { getCountryCode } from "@/store/actions/countryActions";
import { useDispatch,  } from "react-redux";

const Index: UserComponent = () => {
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const { index } = router.query; 
    const country = useSelector((state: RootState) => state.package.country);
    const selectedCountry = useSelector((state: RootState) => state.country.selectedCountry);
      const [loading, setLoading] = useState(true);

      useEffect(() => {
        if (!selectedCountry && typeof index === 'string') {
          const countryName = index
            .replace(/^esim-/, '')            
            .replace(/-/g, ' ')               
            .replace(/\b\w/g, char => char.toUpperCase());
    
          // if(countryName === 'Usa') {
          //   dispatch(getCountryCode('United States'));
          // } else if(countryName === 'Uk') {
          //   dispatch(getCountryCode('United Kingdom'));
          // } else if(countryName === 'Uae') {
          //   dispatch(getCountryCode('United Arab Emirates'));
          // } else if(countryName === 'Cote Divoire') {
          //   dispatch(getCountryCode("Cote d'Ivoire"));
          // } 
          // else {
            dispatch(getCountryCode(index));
          // }
        }
      }, [index, selectedCountry, dispatch]);
    
      useEffect(() => {
        if (selectedCountry !== undefined) {
          setLoading(false);
        }
      }, [selectedCountry]);

    const [showModal, setShowModal] = useState(false);

    const handleClose = () => setShowModal(false);
    const handleShow = () => setShowModal(true);
    

    return (
        <div>
            <div className='content mt-3'>
                <div className="card esimMain-content userDetailPage addCountryDetail-Responsive">
                    <div className="card-header border-0 bg-transparent mt-2">
                        <h3 className="card-title header-content">Add New eSIM</h3>
                    </div>
                    <Package countryCode={selectedCountry?.code} pageType="new-sim" country={selectedCountry} />
                    {/* <button onClick={handleShow}>Open Modal</button> */}
                    {/* <PackageModal show={showModal} handleClose={handleClose} country={country} /> */}
                </div>
            </div>
        </div>
    );
};

Index.useUserLayout = true;
export default Index;
