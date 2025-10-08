import React, { ReactNode, useEffect, useState, useMemo } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { RootState, AppDispatch } from "../../store/store";
import { initializeAuth } from "../../store/actions/authActions";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { Sidebar } from "../influencer/Sidebar";
import {InfluencerHeader } from "../influencer/InfluencerHeader";
import { DashboardHeader } from "../header/DashboardHeader";
import withRoleProtection from '@/hocs/withRoleProtection';

const stripePublicKey = process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY || "";

const stripePromise = loadStripe(stripePublicKey);

interface InfluencerLayoutProps {
  children: ReactNode;
}

const InfluencerLayout: React.FC<InfluencerLayoutProps> = ({ children }) => {
  const dispatch = useDispatch<AppDispatch>();

  const [isLoading, setIsLoading] = useState(true);

  const router = useRouter();

  // Use memoization to prevent unnecessary re-renders
  const token = useSelector((state: RootState) => state.auth.token);
  const influencer = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    const initialize = async () => {
      try {
        await dispatch(initializeAuth());
      } finally {
        setIsLoading(false);
      }
    };
    initialize();
  }, [dispatch]);

  useEffect(() => {
    if (!isLoading) {
      if (!token || !influencer) {
        router.replace("/login");
      } else if (
        influencer &&
        !influencer.email_verified_at &&
        router.pathname !== "/otp-verify"
      ) {
        router.replace("/otp-verify");
      }
    }
  }, [token, influencer, router, isLoading]);

  const stripe = useMemo(() => stripePromise, []);

  return (
    <Elements stripe={stripe}>
      <div>
        <div className="user-dashboard">
        <DashboardHeader/>
          <div className="user-main-content">
            <Sidebar />
            <main className="content-wrapper">{children}</main>
          </div>
        </div>
      </div>
    </Elements>
  );
};

export default withRoleProtection(InfluencerLayout, 'Partner');
