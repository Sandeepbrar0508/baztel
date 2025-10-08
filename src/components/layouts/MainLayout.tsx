import React, { useEffect, ReactNode } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/router';
import Header from '../header/Header';
import Footer from '../common/Footer';
import { RootState,AppDispatch } from '../../store/store';
import { initializeAuth } from '../../store/actions/authActions';


interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {

  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    // Initialize auth state on app load
    dispatch(initializeAuth());
  }, [dispatch]);

  const router = useRouter();
  const token = useSelector((state: RootState) => state.auth.token);
  const user = useSelector((state: RootState) => state.auth.user);


  useEffect(() => {
    if (token && user) {
      if (!user.email_verified_at && router.pathname !== '/otp-verify') {
        // If the user is logged in but not verified, redirect to the OTP screen
        router.replace('/otp-verify');
      }
    }
  }, [token, user, router]);

  return (
    <div>
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
