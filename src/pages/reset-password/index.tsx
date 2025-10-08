import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useForm, FormProvider } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import { useRouter } from 'next/router';
import { changePassword } from '@/store/actions/authActions';
import PasswordInput from '../../components/inputs/PasswordInput';
import EmailInput from '../../components/inputs/EmailInput';
import TextInput from '../../components/inputs/TextInput';
import { AuthComponent } from '@/types/authComponent';
import images from '../../images/images';


const Index: AuthComponent = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const methods = useForm();
  const { handleSubmit } = methods;
  const loading = useSelector((state: RootState) => state.auth.loading);

  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    if (router.isReady) {
      const token = router.query.token as string;
      setToken(token);
    }
  }, [router.isReady, router.query.token]);

  const onSubmit = async (data: any) => {
    const body = { token: token, password: data.password, password_confirmation: data.confirm_password };
    const response = await dispatch(changePassword(body));
    if (typeof response !== 'undefined') {
      router.push({ pathname: '/login' });
    }
  };

  return (
    <div>
      <div className="Login-outer">
        <a className="go-back" href="/"><span><img src={images.Arrow.src} alt="arrow" /></span>Go Back</a>
        <div className="login-inner">
          <div className="login-tab-inner forgot-password">
            <div className="login-title">Recover Password</div>
            <p className="not-account">Create your new password here</p>
            <div className="login-inputs">
              <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)} className="login-inputs">
                  <PasswordInput name="password" label="New Password" />
                  <PasswordInput name="confirm_password" label="Confirm Password" />
                  <button disabled={loading} className="login-btn view-btn login-page-btn mt-3" type="submit">
                    {loading ? 'Submitting...' : 'Submit'}
                  </button>
                </form>
              </FormProvider>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Index.useAuthLayout = true;
export default Index;
