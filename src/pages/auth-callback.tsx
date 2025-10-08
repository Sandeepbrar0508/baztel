import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { setUser, setToken, setHaveEsim, setUserReferralQr, setEsimStatus } from '../store/slices/authSlice';
import { showSuccessToast } from '@/utils/toast';
import { handleApiResponse } from '@/utils/apiHandler';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';


const OAuthCallback: React.FC = () => {
  const router = useRouter();
  let dispatch = useDispatch();
  useEffect(() => {
    if (router.isReady) {
      const { token, response, status, message } = router.query as any;

      if (token && response && status == "success") {
        showSuccessToast('User login successfully')
        const userInfo: Record<string, any> = JSON.parse(decodeURIComponent(response as string));
        dispatch(setUser(userInfo.user));
        dispatch(setToken(token));
        dispatch(setHaveEsim(userInfo.haveEsim));
        dispatch(setUserReferralQr(userInfo.referralQr));
        dispatch(setEsimStatus(userInfo.esimStatus));
        router.push('/users/dashboard');
      }
      else if (status == "error" && message) {
        router.push('/login')
        toast.error(message)
      }
    }
  }, [router]);

  return  <div className="loader-overlay m-0">
              <Spinner
                  animation="border"
                  role="status"
                  style={{ borderColor: '#8c82fc', borderTopColor: 'transparent' }}
              >
                  <span className="visually-hidden">Loading...</span>
              </Spinner>
          </div>;
};

export default OAuthCallback;
