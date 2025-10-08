import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { getReferralStatistics } from "@/store/actions/influencerActions";
import images from '@/images/images';
import Image from 'next/image';

const InfluencerDashboardStats = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, revenueStats, error } = useSelector(
    (state: RootState) => state.revenue
  );

  const [statsData, setStatsData] = useState({
    totalRegistrations: 0,
    registrationPercentageChange: 0,
    registrationStatus: "",
    totalEsims: 0,
    esimPercentageChange: 0,
    esimStatus: "",
    totalRunningEsims: 0,
    runningEsimPercentageChange: 0,
    runningEsimStatus: "",
    totalRevenue: 0,
    revenuePercentageChange: 0,
    revenueStatus: "",
  });

  useEffect(() => {
    dispatch(getReferralStatistics());
  }, [dispatch]);

  useEffect(() => {
    if (revenueStats) {
      setStatsData({
        totalRegistrations: revenueStats?.registeration_stats?.total_registrations || 0,
        registrationPercentageChange: revenueStats?.registeration_stats?.registration_percentage_change || 0,
        registrationStatus: revenueStats?.registeration_stats?.registration_status,
        totalEsims: revenueStats?.esim_stats?.total_esims || 0,
        esimPercentageChange: revenueStats?.esim_stats?.esim_percentage_change || 0,
        esimStatus: revenueStats?.esim_stats?.esim_status,
        totalRunningEsims: revenueStats?.running_esim_stats?.total_running_esims || 0 ,
        runningEsimPercentageChange: revenueStats?.running_esim_stats?.running_esim_percentage_change || 0,
        runningEsimStatus: revenueStats?.running_esim_stats?.running_esim_status,
        totalRevenue: revenueStats?.revenue_stats?.total_revenue || 0,
        revenuePercentageChange: revenueStats?.revenue_stats?.revenue_percentage_change || 0,
        revenueStatus: revenueStats?.revenue_stats?.revenue_status,
      });
    }
  }, [revenueStats]);

  if (isLoading) return <div>Loading...</div>;

  if (error) return <div>Error: {error}</div>;

  return (
    <div className="row">
      <div className="col-xxl-3 col-xl-4 col-lg-6 mb-3">
        <div className="influencerstats-1 h-100">
          <img src={images.RegistraionStats.src} alt="Total Registrations" />
          <div>
            <h4 className="stats-heading">{statsData.totalRegistrations}</h4>
            <p className="stats-description mb-2">Total Registrations</p>
            <p className="stats-subHeading">
              <img 
                src={statsData.registrationStatus === "up" ? images.UpArrowGreen.src : images.DownArrowRed.src} 
                alt="Status" 
              />
              {statsData.registrationPercentageChange}% (30 days)
            </p>
          </div>
        </div>
      </div>
      <div className="col-xxl-3 col-xl-4 col-lg-6 mb-3">
        <div className="influencerstats-2 h-100">
          <img src={images.EsimStats.src} alt="Total eSIMs" />
          <div>
            <h4 className="stats-heading">{statsData.totalEsims}</h4>
            <p className="stats-description mb-2">Total eSIMs</p>
            <p className="stats-subHeading">
              <img 
                src={statsData.esimStatus === "up" ? images.UpArrowGreen.src : images.DownArrowRed.src} 
                alt="Status" 
              />
              {statsData.esimPercentageChange}% (30 days)
            </p>
          </div>
        </div>
      </div>
      <div className="col-xxl-3 col-xl-4 col-lg-6 mb-3">
        <div className="influencerstats-3 h-100">
          <img src={images.RuningEsimStats.src} alt="Running eSIMs" />
          <div>
            <h4 className="stats-heading">{statsData.totalRunningEsims}</h4>
            <p className="stats-description mb-2">Running eSIMs</p>
            <p className="stats-subHeading">
              <img 
                src={statsData.runningEsimStatus === "up" ? images.UpArrowGreen.src : images.DownArrowRed.src} 
                alt="Status" 
              />
              {statsData.runningEsimPercentageChange}% (30 days)
            </p>
          </div>
        </div>
      </div>
      <div className="col-xxl-3 col-xl-4 col-lg-6 mb-3">
        <div className="influencerstats-4 h-100">
          <img src={images.RevenueStats.src} alt="Total Revenue" />
          <div>
            <h4 className="stats-heading">${statsData.totalRevenue}</h4>
            <p className="stats-description mb-2">Total Revenue</p>
            <p className="stats-subHeading">
              <img 
                src={statsData.revenueStatus === "up" ? images.UpArrowGreen.src : images.DownArrowRed.src} 
                alt="Status" 
              />
              {statsData.revenuePercentageChange}% (30 days)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfluencerDashboardStats;
