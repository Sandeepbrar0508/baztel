import React, { ReactNode, useEffect,useState } from "react";
import { UserHeader } from "../user/UserHeader";
import Sidebar from "@/components/user/Sidebar";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { RootState,AppDispatch } from '../../store/store';
import { initializeAuth,logout } from '../../store/actions/authActions';
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { DashboardHeader } from "../header/DashboardHeader";
import withRoleProtection from "@/hocs/withRoleProtection";

const stripePublicKey = process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY || "";

const stripePromise = loadStripe(stripePublicKey);

interface UserLayoutProps {
  children: ReactNode;
}

const UserLayout: React.FC<UserLayoutProps> = ({ children }) => {
  const dispatch = useDispatch<AppDispatch>();

  const [isLoading, setIsLoading] = useState(true);

  const router = useRouter();
  const token = useSelector((state: RootState) => state.auth.token);
  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    if (!isLoading) {
      if (!token || !user) {
        router.push('/login');
      } else if (user && !user.email_verified_at && router.pathname !== '/otp-verify') {
        // If the user is logged in but not verified, redirect to the OTP verification screen
        router.push('/otp-verify');
      }
    }
  }, [token, user, router]);


  useEffect(() => {
    // Initialize auth state on app load
    const initialize = async () => {
      await dispatch(initializeAuth());
      setIsLoading(false); // Auth state has finished initializing
    };
    initialize();
  }, [dispatch]);

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'token' && !event.newValue) {
        dispatch(logout()); // clear Redux state
        router.push('/login');
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [dispatch, router]);


 
  return (
    <Elements stripe={stripePromise}>
      <div>
        <div className="user-dashboard">
          <DashboardHeader />
          <div className="user-main-content">
            <Sidebar />
            <main className="content-wrapper">{children}</main>
          </div>
        </div>
      </div>
    </Elements>
  );
};

export default withRoleProtection(UserLayout, 'User');
