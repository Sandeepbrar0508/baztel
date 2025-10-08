import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '@/styles/globals.css';
import '@/styles/user.css';
import '@/styles/custom.css';
import MainLayout from '@/components/layouts/MainLayout';
import AuthLayout from '@/components/layouts/AuthLayout';
import UserLayout from '@/components/layouts/UserLayout';
import InfluencerLayout from '@/components/layouts/InfluencerLayout';
import MetaTags from '@/components/layouts/MetaTags'; 
import GoogleAnalytics from '@/components/common/GoogleAnalytics';
import { Provider, useDispatch, useSelector } from 'react-redux';
import store, { RootState, AppDispatch } from '../store/store';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { checkUserStatus, logout } from '../store/actions/authActions';

import { Poppins } from 'next/font/google';
import GoogleTagManager from '@/components/common/GoogleTagManager';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'], // Customize as needed
  variable: '--font-poppins', // Optional: to use with CSS variables
});
interface MyAppProps {
  Component: React.ComponentType<any> & { 
    useAuthLayout?: boolean; 
    useUserLayout?: boolean; 
    useInfluencerLayout?: boolean; 
  };
  pageProps: any;
}

const layouts: Record<string, React.FC<{ children: React.ReactNode }>> = {
  auth: AuthLayout,
  user: UserLayout,
  influencer: InfluencerLayout,
};

const noLayoutRoutes = ['/auth-callback'];

const MyApp = ({ Component, pageProps }: MyAppProps) => {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);

  return (
    <Provider store={store}>
      <AppContent Component={Component} pageProps={pageProps} />
    </Provider>
  );
};

const AppContent = ({ Component, pageProps }: MyAppProps) => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const token = useSelector((state: RootState) => state.auth.token);
  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js' as any);
  }, []);
  // useEffect(() => {
  //   if (token && user) {
  //     // Check user status every 5 minutes
  //     const intervalId = setInterval(() => {
  //       dispatch(checkUserStatus());
  //     }, 10000);

  //     // Cleanup interval on component unmount
  //     return () => clearInterval(intervalId);
  //   }
  // }, [token, user, dispatch]);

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

  const isNoLayout = noLayoutRoutes.includes(router.pathname);
  const Layout = isNoLayout
    ? ({ children }: { children: React.ReactNode }) => <>{children}</>
    : layouts[Component.useAuthLayout
      ? 'auth'
      : Component.useUserLayout 
      ? 'user' 
      : Component.useInfluencerLayout
      ? 'influencer'
      : ''] || MainLayout;

  return (
    <>
      {/* <GoogleAnalytics /> ✅ Google Analytics Component */}
      <GoogleTagManager />
      <MetaTags
        title={process.env.NEXT_PUBLIC_APP_NAME || 'BazTel eSIM'}
        description="BazTel eSIM - Your Gateway to Seamless Travel and Big Savings!"
        image={`${process.env.NEXT_PUBLIC_BACKEND_URL || ''}images/baztel-meta-logo.png`}
        url={process.env.NEXT_PUBLIC_APP_URL || 'https://baztel.co'}
      />

      <Layout>
       <div className={`${poppins.className}`}>
          <Component {...pageProps} />
        </div>
        {/* <ToastContainer /> */}
      </Layout>

      <ToastContainer />
    </>
  );
};

export default MyApp;
