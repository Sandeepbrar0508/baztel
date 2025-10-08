import images from "../../images/images";
import Image from "next/image";
import React, { useState } from "react";
import { Spinner } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import {
  sendVerificationCode,
  verifyEmailCode, verifyCaptcha
} from "@/store/actions/authActions";
import ReCAPTCHA from "react-google-recaptcha";
import { showErrorToast } from "@/utils/toast";


interface BillingSectionProps {
  onEmailVerified: (email: string) => void;
}

const BillingSection: React.FC<BillingSectionProps> = ({ onEmailVerified }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [isCodeSent, setIsCodeSent] = useState<boolean>(false);
  const [verificationCode, setVerificationCode] = useState<string>("");
  const [isVerified, setIsVerified] = useState<boolean>(false);
  const [captcha, setCaptchaToken] = useState<string | null>(null);

  // Separate loading states
  const [isSendingCode, setIsSendingCode] = useState<boolean>(false);
  const [isVerifyingCode, setIsVerifyingCode] = useState<boolean>(false);

  const auth = useSelector((state: RootState) => state.auth.token);
  const user = useSelector((state: RootState) => state.auth.user);

  const handleSendCode = async () => {
    if (!captcha) {
        showErrorToast("reCAPTCHA is required to login");
        return;
      }
    setIsSendingCode(true); // Start sending code process
    setIsCodeSent(false);
    const captchaVerified = await dispatch(verifyCaptcha(captcha) as any);
     
    if (!captchaVerified) {
      showErrorToast("Captcha verification failed. Please try again.");
      setIsSendingCode(false); 
      return;
    }

     
    
    try {
      const response = await dispatch(
        sendVerificationCode({
          email,
          first_name: firstName,
          last_name: lastName,
        })
      );
      if (response.responseData) {
        setIsCodeSent(true);
      }
    } catch (error) {
      console.error("Failed to send verification code:", error);
    } finally {
      setIsSendingCode(false); // Reset loading state
    }
  };

  const handleVerifyCode = async () => {
    setIsVerifyingCode(true); // Start verifying process
    try {
      const response = await dispatch(
        verifyEmailCode({ email, otp: verificationCode })
      );
      if (response.success) {
        setIsVerified(true);
        onEmailVerified(email);
      }
    } catch (error) {
      console.error("Failed to verify code:", error);
    } finally {
      setIsVerifyingCode(false); // Reset loading state
    }
  };

  return (
    <div className="col-md-6 col-sm-12">
      <div className="billing-details">
        <h2>Billing Details</h2>

        <div className="col">
          {!auth ? (
            <input
              className="login-input"
              name="first_name"
              type="text"
              value={firstName}
              placeholder="First Name*"
              onChange={(e) => setFirstName(e.target.value)}
            />
          ) : (
            <div className="row mb-3">
              <div className="col-md-3">
                <label className="billingdetail-viewlabel">First Name:</label>
              </div>
              <div className="col-md-9">
                <p className="m-0">{user?.first_name}</p>
              </div>
            </div>
          )}
        </div>

        <div className="col">
          {!auth ? (
            <input
              className="login-input"
              type="text"
              value={lastName}
              placeholder="Last Name*"
              onChange={(e) => setLastName(e.target.value)}
            />
          ) : (
            <div className="row mb-3">
              <div className="col-md-3">
                <label className="billingdetail-viewlabel">Last Name:</label>
              </div>
              <div className="col-md-9">
                <p className="m-0">{user?.last_name}</p>
              </div>
            </div>
          )}
        </div>

        <div className="col">
          {!auth ? (
            <input
              className="login-input"
              type="email"
              placeholder="Email Address*"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          ) : (
            <div className="row">
              <div className="col-md-3">
                <label className="billingdetail-viewlabel">Email:</label>
              </div>
              <div className="col-md-9">
                <p className="m-0"> {user?.email}</p>
              </div>
            </div>
          )}
        </div>

        {!auth && (
          <div className="form-btn">
            <ReCAPTCHA
              style={{ marginTop: 15 }}
              sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
              onChange={(token: string | null) => {
                setCaptchaToken(token);
              }}
            />
            <button
              className="login-btn d-flex w-100 justify-content-center login-page-btn text-center btn btn-primary"
              onClick={handleSendCode}
              disabled={isSendingCode || !email || !firstName || !lastName}
            >
              {isSendingCode ? (
                <>
                  <Spinner animation="border" size="sm" /> Processing ...
                </>
              ) : isCodeSent ? (
                "Resend Code"
              ) : (
                "Verify Your Email"
              )}
            </button>
          </div>
        )}

        {!auth && isCodeSent && (
          <div className="col mt-4">
            <input
              className="login-input"
              type="text"
              placeholder="Enter Verification Code*"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
            />
            <button
              className="login-btn mt-2 w-100"
              onClick={handleVerifyCode}
              disabled={isVerifyingCode}
            >
              {isVerifyingCode ? (
                <>
                  <Spinner animation="border" size="sm" /> Verifying Code...
                </>
              ) : (
                "Verify Code"
              )}
            </button>
          </div>
        )}

        <h2>Ready to Get Connected?</h2>
        <ul>
          {[
            {
              title: "Trip Cancellation Guarantee",
              desc: "Enjoy peace of mind with 100% refund if your trip gets canceled.",
            },
            {
              title: "Instant Installation",
              desc: "Ready to go immediately after purchase.",
            },
            {
              title: "No Hidden Fees",
              desc: "Transparent pricing with no surprises.",
            },
            {
              title: "Secure Payment",
              desc: "Your payment information is protected with top encryption security.",
            },
            {
              title: "24/7 Customer Support",
              desc: "We’re here to help you anytime, anywhere.",
            },
          ].map((item, index) => (
            <li key={index}>
              <div className="get-connect">
                <img src={images.Tick.src} alt={item.title}/>
                <div>
                  <h5>{item.title}</h5>
                  <p>{item.desc}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default BillingSection;
