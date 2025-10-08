import { useState } from 'react';
import OtpInput from 'react-otp-input';
import Image from "next/image";
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/router';
import images from '../../images/images';
import { logout } from '@/store/actions/authActions';

import { RootState } from '@/store/store';





interface OtpScreenProps {
  title: string;
  message: string;
  onSubmit: (otp: string) => Promise<void>;
  onResend: () => Promise<void>;
  onLogout: () => Promise<void>;
}

const OtpScreen: React.FC<OtpScreenProps> = ({ title, message, onSubmit, onResend, onLogout }) => {
  const [otp, setOtp] = useState<string>('');
  const [sloading, setSloading] = useState<boolean>(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const loading = useSelector((state: RootState) => state.auth.loading);
  const handleLogout = () => {
    dispatch(logout());
    onLogout(); // Clear token and user data from the store
  };

  const handleVerify = async (e:any) => {
    try{
      e.preventDefault();
      setSloading(true);
      await onSubmit(otp);
    }catch{
      setSloading(false);
    }finally{
      setSloading(false);
    }
  
  };

  const handleResend = async () => {
    await onResend();
  };
  

  return (
    <div>
      <div className='Login-outer'>
          <a className='go-back' onClick={handleLogout}>
          <span><img src={images.Arrow.src} alt='arrow' /></span>Logout
           </a>
        <div className='login-inner'>
          <div className='login-tab-inner forgot-password'>
            <div className='login-title'>{title}</div>
            <p className='not-account'>{message}</p>
            <div className='login-inputs otp-input'>
              <OtpInput
                value={otp}
                onChange={setOtp}
                numInputs={4}
                renderSeparator={<span>-</span>}
                renderInput={(props) => <input {...props} />}
              />
              <div className="for-div">
                <a  className="forgot-pwd cursur fs-6"  onClick={handleResend}>{loading ? 'Sending..':'Resend OTP'}</a>
              </div>
              <button className=" cursur login-btn view-btn login-page-btn mt-3" disabled={sloading} onClick={handleVerify}>{sloading ? 'Submitting..':'Submit'}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default OtpScreen;
