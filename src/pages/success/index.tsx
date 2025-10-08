import { useState } from 'react';
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/router';
import images from '../../images/images';
import { logout } from '@/store/actions/authActions';
import { AuthComponent } from '@/types/authComponent';
import { RootState } from '@/store/store';

const SuccessScreen: AuthComponent = () => {
  const [sloading, setSloading] = useState<boolean>(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const loading = useSelector((state: RootState) => state.auth.loading);
  const auth = useSelector((state: RootState) => state.auth.token);
  const user = useSelector((state: RootState) => state.auth.user);

  const navigateTo = user
    ? user.user_type === 'Partner'
      ? '/influencer/dashboard'
      : '/users/dashboard'
    : '/login';

  const handleNavigation = () => {
        router.push(navigateTo);
    };

  return (
    <div>
      <div className="Login-outer">
        <div className="login-inner">
          <div className="login-tab-inner forgot-password">
            <div className="login-inputs otp-input">
              <img
                src={images.Tick.src}
                alt="success"
                width={82}
                height={80}
              />
            </div>
            <div className="login-title">Successfully Connected !!</div>
            <p className="not-account">
              You have successfully connected the account
            </p>
            {/* <div className="login-inputs otp-input">
              <button
                className="cursur login-btn view-btn login-page-btn mt-3"
                onClick={handleNavigation}
              >
                {user ? 'Dashboard..' : 'Login'}
              </button>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

SuccessScreen.useAuthLayout = true;
export default SuccessScreen;
