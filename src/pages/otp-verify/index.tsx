import { useDispatch } from 'react-redux';
import { verifyOtp, resendOtp } from '../../store/actions/authActions';
import OtpScreen from '@/components/common/OtpScreen';
import images from '../../images/images';
import Image from "next/image";
import { AuthComponent } from '../../types/authComponent';
import { useRouter } from 'next/router';


const OtpScreenSignup: AuthComponent = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const handleVerifyOtp = async (otp: string) => {
  await dispatch(verifyOtp({ otp }) as any);
  };

  const handleResendOtp = async () => {
    await dispatch(resendOtp() as any);
  };

  const logout = async () => {
    router.replace('/');
  }

  return (
    <OtpScreen
      title="Enter OTP"
      message="Enter the OTP sent to your email to verify your account."
      onSubmit={handleVerifyOtp}
      onResend={handleResendOtp}
      onLogout={logout}
    />
  );
};

OtpScreenSignup.useAuthLayout = true;


export default OtpScreenSignup;
