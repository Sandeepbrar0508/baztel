import React, { useState, useEffect } from 'react';
import { Table } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/store/store';
import Image from 'next/image';
import PackageModal from '@/components/common/packageModal';
import useTopUpPackages from '@/hocks/useTopUpPackages';
import Spinner from "react-bootstrap/Spinner";
import images from '@/images/images';

interface DashboardRightTableProps {
  esim: any;
}

const DashboardRightTable: React.FC<DashboardRightTableProps> = ({ esim }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [page, setPage] = useState(1);
  const [selectedTopUp, setSelectedTopUp] = useState<any>(null);
  const [selectedCountry, setSelectedCountry] = useState<any>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const limit = 10;

  // const topUps = useSelector((state: RootState) => state.package.topUpPackages);

  const { topUpPackages, loading, error } = useTopUpPackages(esim?.planId, limit);

  // useEffect(() => {
  //   if (esim?.planId) {
  //       dispatch(getTopUpPackages({ search: "", limit, is_popular: 0 }));
  //   }
  // }, []);

  const handleChoosePlan = (topUpId: any, country: any) => {
    const selected = topUpPackages.find((topUp) => topUp.id === topUpId);
    setSelectedTopUp(selected);
    setSelectedCountry(country);
    setShowModal(true);

  };

  return (
    <div className="common-card-dashboard scrollbar">
      <h4>Top-up Packages</h4>
      <div className="table-responsive">
        <Table>
          <thead>
            <tr>
              <th>Sr. No.</th>
              <th>Plan</th>
              <th>Data</th>
              <th>Validity</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {topUpPackages?.length > 0 ? (
              <>
                {topUpPackages?.map((topUp, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>
                      <div className="d-flex gap-2 align-items-center">
                        <img src={topUp?.country?.flag} alt="img" width={40} height={40} />
                        <span className='text-nowrap text-truncate'> {topUp?.name}</span>
                      </div>
                    </td>
                    <td>{topUp?.volume}</td>
                    <td>{topUp?.duration} {topUp?.durationUnit}</td>

                    <td>
                      <button className="table-btn" onClick={() => handleChoosePlan(topUp?.id, topUp?.country)}>
                        {topUp?.plan_currency} ${topUp?.plan_price} - Buy Now
                      </button>
                    </td>
                  </tr>
                ))}
              </>
            ) : loading ? (
              <tr>
                <td colSpan={6}>
                  <div className="text-center my-2">
                    <Spinner animation="border" />
                  </div>
                </td>
              </tr>
            ) : (
              <tr>
                <td colSpan={6} className='text-center'><img height={240} className="" src={images.NoTopUp.src} alt="no-topup-found" /></td>
              </tr>
            )}
          </tbody>
        </Table>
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
      </div>
    </div>
  );
};

export default DashboardRightTable;
