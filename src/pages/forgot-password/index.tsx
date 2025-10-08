import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import images from '../../images/images';
import Image from "next/image";
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { AuthComponent } from '../../types/authComponent';
import { RootState, AppDispatch } from '../../store/store';
import { forgotPassword } from '../../store/actions/authActions';
import { Router, useRouter } from 'next/router';
import TextInput from '@/components/inputs/TextInput';
import EmailInput from '@/components/inputs/EmailInput';

const ForgotPassword: AuthComponent = () => {
  const methods = useForm();
    const { handleSubmit } = methods;

  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const loading = useSelector((state: RootState) => state.auth.loading);

  const onSubmit = async  (data: any) => {
    const body = { email: data.email }
   const response  = await  dispatch(forgotPassword(body));
   if (typeof response !== 'undefined') {
    router.push({
      pathname: '/forgot-otp-verification',
      query: { email: data.email }
    });
    }
  };

  
  return (
    <div>
      <div className='Login-outer'>
        <Link className='go-back' href="/"><span><img src={images.Arrow.src} alt='arrow' /></span>Go Back</Link>
        <div className='login-inner'>
          <div className='login-tab-inner forgot-password'>
            <div className='login-title'>Forgot Password</div>
            <p className='not-account'>Enter the email address that is associated with your account for verify.</p>
            <FormProvider {...methods}>

            <form onSubmit={handleSubmit(onSubmit)} className='login-inputs'>
              <EmailInput name='email' label='Email'/>        
              <button disabled={loading} className="login-btn view-btn login-page-btn mt-3" type="submit">{loading ? 'Submitting...' : 'Submit'}</button>
            </form>
            </FormProvider>

          </div>
        </div>
      </div>
    </div>
  );
};

// Set the custom property
ForgotPassword.useAuthLayout = true;

export default ForgotPassword;
