import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useDispatch } from "react-redux";
import { signup, verifyCaptcha } from "../../../store/actions/authActions";
import { useRouter } from "next/router";
import GoogleLoginComponent from "./GoogleLoginComponent";
import FacebookLoginComponent from "./FacebookLoginComponent";
import TwitterLoginComponent from "./TwitterLoginComponent";
import TextInput from "@/components/inputs/TextInput";
import EmailInput from "@/components/inputs/EmailInput";
import PasswordInput from "@/components/inputs/PasswordInput";
import AppleLoginComponent from "./AppleLoginComponent";
import ReCAPTCHA from "react-google-recaptcha";
import { showErrorToast } from "@/utils/toast";

interface SignupTabProps {
  goToLoginTab: (
    event: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => void;
}

const SignupTab: React.FC<SignupTabProps> = ({ goToLoginTab }) => {
  const signupMethods = useForm();
  const dispatch = useDispatch();
  const router = useRouter();
  const [captcha, setCaptchaToken] = useState<string | null>(null);

  const [loading, setLoading] = useState<boolean>(false);

  const handleSignupSubmit = async (data: any) => {
    if (!captcha) {
      showErrorToast("reCAPTCHA is required to register");
      return;
    }
    setLoading(true);
    try {
      // 1️⃣ Verify captcha first
      const captchaVerified = await dispatch(verifyCaptcha(captcha) as any);

      if (!captchaVerified) {
        showErrorToast("Captcha verification failed. Please try again.");
        setLoading(false);
        return;
      }
      const response = await dispatch(
        signup({
          email: data.email,
          password: data.password,
          first_name: data.first_name,
          last_name: data.last_name,
          user_type: "User",
        }) as any
      );
      if (typeof response !== "undefined") {
        router.push("/otp-verify");
      }
    } catch (error) {
      // Handle errors if needed
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-tab-inner">
      <div className="login-title">Sign Up</div>
      <p className="not-account">
        Already have an account? <a onClick={goToLoginTab}>Login</a>
      </p>
      <ul className="social-signup-ul">
        <li>
          <GoogleLoginComponent />
        </li>
        <li>
          <FacebookLoginComponent />
        </li>
        {/* <li><TwitterLoginComponent /></li> */}
        <li>
          <AppleLoginComponent />
        </li>
      </ul>
      <div className="continue-email">
        <hr />
        <span>or continue with email</span>
      </div>
      <FormProvider {...signupMethods}>
        <form onSubmit={signupMethods.handleSubmit(handleSignupSubmit)}>
          <TextInput
            name="first_name"
            label="First Name"
            placeholder="First Name"
            isRequired={true}
            requiredSign={true}
          />
          <TextInput
            name="last_name"
            label="Last Name"
            placeholder="Last Name"
            isRequired={true}
            requiredSign={true}
          />
          <EmailInput
            name="email"
            label="Email"
            placeholder="Email"
            requiredSign={true}
          />
          <PasswordInput
            name="password"
            label="Password"
            placeholder="********"
          />
          <ReCAPTCHA
            style={{ marginTop: 15 }}
            sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
            onChange={(token: string | null) => {
              setCaptchaToken(token);
            }}
          />
          <button
            type="submit"
            className="login-btn view-btn login-page-btn"
            disabled={loading}
          >
            {loading ? <span>Loading...</span> : "Sign Up"}
          </button>
        </form>
      </FormProvider>
    </div>
  );
};

export default SignupTab;
