import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { login,verifyCaptcha } from '../../../store/actions/authActions';
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import GoogleLoginComponent from './GoogleLoginComponent';
import FacebookLoginComponent from './FacebookLoginComponent';
import AppleLoginComponent from './AppleLoginComponent';
import Link from 'next/link';
import EmailInput from '@/components/inputs/EmailInput';
import PasswordInput from '@/components/inputs/PasswordInput';
import { showErrorToast } from "@/utils/toast";
import ReCAPTCHA from "react-google-recaptcha";

interface LoginTabProps {
  goToSignupTab: (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
}

const LoginTab: React.FC<LoginTabProps> = ({ goToSignupTab }) => {
  const loginMethods = useForm();
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const [captcha, setCaptchaToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleLoginSubmit = async (data: any) => {
    if (!captcha) {
      showErrorToast("reCAPTCHA is required to login");
      return;
    }
  
    setLoading(true);
  
    try {
      const captchaVerified = await dispatch(verifyCaptcha(captcha) as any);
  
      if (!captchaVerified) {
        showErrorToast("Captcha verification failed. Please try again.");
        setLoading(false);
        return;
      }
  
      const response = await dispatch(login({ email: data.email, password: data.password }) as any);
  
      if (response) {
        const user = useSelector((state: RootState) => state.auth.user);
        user?.user_type === 'User'
          ? router.replace('/users/dashboard')
          : router.replace('/influencer/dashboard');
      }
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <div className='login-tab-inner'>
      <div className='login-title'>Login</div>
      <p className='not-account'>Don’t have an account? <a  onClick={goToSignupTab}>Sign Up</a></p>
      <ul className='social-signup-ul'>
        <li><GoogleLoginComponent /></li>
        <li><FacebookLoginComponent /></li>
        <li><AppleLoginComponent /></li>
      </ul>
      <div className='continue-email'>
        <hr />
        <span>or continue with email</span>
      </div>
      <FormProvider {...loginMethods}>
        <form onSubmit={loginMethods.handleSubmit(handleLoginSubmit)}>
          <EmailInput name="email" label="Email" placeholder='Email' />
          <PasswordInput name="password" label="Password" placeholder='*********' />
          <div className='for-div'>
            <label className="check-container">
              Keep me Logged in
              <input type="checkbox" />
              <span className="checkmark"></span>
            </label>
            <Link href="/forgot-password" className='forgot-pwd'>Forgot Password?</Link>
          </div>
          <ReCAPTCHA
            style={{ marginTop: 15 }}
            sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ''}
            onChange={(token: string | null) => {
              setCaptchaToken(token);
            }}
          />
          <button type="submit" className="login-btn view-btn login-page-btn" disabled={loading}>
            {loading ? <span>Loading...</span> : 'Login'}
          </button>
        </form>
      </FormProvider>
    </div>
  );
};

export default LoginTab;

