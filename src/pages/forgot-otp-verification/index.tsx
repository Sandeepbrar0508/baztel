import { useDispatch } from 'react-redux';
import { verifyOtpForgot, resendOtp, resendOtpForgot } from '../../store/actions/authActions';
import OtpScreen from '@/components/common/OtpScreen';
import { useRouter } from 'next/router';
import { AuthComponent } from '@/types/authComponent';
import { useEffect, useState } from 'react';
import { queryObjects } from 'v8';

const OtpScreenForgotPassword: AuthComponent = () => {

    const router = useRouter();

    const dispatch = useDispatch();


    const [email, setEmail] = useState<string | null>(null);

    useEffect(() => {
        if (router.isReady) {
            // Retrieve the email from the query params
            const emailFromQuery = router.query.email as string;
            setEmail(emailFromQuery);
        }
    }, [router.isReady, router.query.email]);


    const handleVerifyOtp = async (otp: string) => {
        const body = { email: email, otp: otp }
        const data = await dispatch(verifyOtpForgot(body) as any);
        if (typeof data !== 'undefined')  {
            const token = data.responseData.token;
            router.push({
                pathname: '/reset-password',
                query: { token: token }
              });
            
            // Redirect to the reset password page
        }
    };

    const handleResendOtp = async () => {
        const body = { email: email}
        await dispatch(resendOtpForgot(body) as any);
    };

    const logout = async () => {
        router.replace('/');
    }

    return (
        <OtpScreen
            title="Reset Password"
            message="Enter the OTP sent to your email to reset your password."
            onSubmit={handleVerifyOtp}
            onResend={handleResendOtp}
            onLogout={logout} // Or leave it undefined if no logout link is needed
        />
    );
};
OtpScreenForgotPassword.useAuthLayout = true;
export default OtpScreenForgotPassword;
