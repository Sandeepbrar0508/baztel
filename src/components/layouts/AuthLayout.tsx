import { useEffect, ReactNode } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/router';
import { RootState, AppDispatch } from '../../store/store'; // Adjust the import path to your RootState type
import { initializeAuth } from '../../store/actions/authActions';

interface AuthLayoutProps {
  children: ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {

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

      if (user.email_verified_at) {
        user.user_type == 'User' ? router.replace('/users/dashboard') : router.replace('/influencer/dashboard');  
      }
    }
  }, [token, user, router]);

  return (
      <main>{children}</main>
  );
};

export default AuthLayout;
