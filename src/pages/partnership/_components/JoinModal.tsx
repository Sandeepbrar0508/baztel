import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { RootState } from "@/store/store";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import TextInput from "@/components/inputs/TextInput";
import EmailInput from "@/components/inputs/EmailInput";
import TextAreaInput from "@/components/inputs/TextAreaInput";
import { signup, verifyCaptcha } from "@/store/actions/authActions";
import { showErrorToast, showSuccessToast } from "@/utils/toast";
import ReCAPTCHA from "react-google-recaptcha";

const JoinModal: React.FC = () => {
  const signupMethods = useForm();
  const dispatch = useDispatch();
  const router = useRouter();

  const [show, setShow] = useState(false);
  const [captcha, setCaptchaToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const isAuthenticated = useSelector((state: RootState) => state.auth.user);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleSignupSubmit = async (data: any) => {

    if (isAuthenticated) {
      showErrorToast("Already Logged In !");
      return;
    }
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
          user_type: "Partner",
          address: data.address,
          additional_info: data.additional_info,
          first_name: data.first_name,
          last_name: data.last_name,
          phone_number: data.phone_number,
          company_name: data.company_name,
        }) as any
      );
      if (typeof response !== "undefined") {
        router.push("/otp-verify");
      }
    } catch (error) {
      console.error("Error during signup:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button className="login-btn view-btn get-started" onClick={handleShow}>
        Get Started
      </button>

      <Modal
        className="MainJoin-modal"
        size="lg"
        show={show}
        onHide={handleClose}
        centered
      >
        <Modal.Header className="border-0 pb-0" closeButton />
        <Modal.Body>
          <div className="joinModal-content">
            <h5 className="main-heading">Join Now</h5>
            <h6 className="sub-heading">
              Thank you for your interest in BazTel Distribution Partner
            </h6>
            <p className="heading-description mb-5">
              Request to share the below information so that we can be in touch
              soon.
            </p>
            <FormProvider {...signupMethods}>
              <form onSubmit={signupMethods.handleSubmit(handleSignupSubmit)}>
                <Form.Group className="mb-1">
                  <TextInput
                    name="first_name"
                    label="First Name"
                    placeholder="First Name"
                    isRequired
                    requiredSign={true}
                  />
                </Form.Group>
                <Form.Group className="mb-1">
                  <TextInput
                    name="last_name"
                    label="Last Name"
                    placeholder="Last Name"
                    isRequired
                    requiredSign={true}
                  />
                </Form.Group>
                <Form.Group className="mb-1">
                  <EmailInput
                    name="email"
                    label="Email"
                    placeholder="Email"
                    requiredSign={true}
                  />
                </Form.Group>
                <Form.Group className="mb-1">
                  <TextInput
                    name="phone_number"
                    label="Phone No"
                    placeholder="Phone No"
                    validation={{
                      pattern: {
                        value:
                          /^(\+\d{1,4}[-\s]?)?(\(?\d{1,5}\)?[-\s]?)?\d{1,15}$/,
                        message: "Please enter a valid phone number.",
                      },
                    }}
                    isRequired
                    requiredSign={true}
                  />
                </Form.Group>
                <Form.Group className="mb-1">
                  <TextInput
                    name="company_name"
                    label="Company Name"
                    placeholder="Company Name"
                    isRequired
                    requiredSign={true}
                  />
                </Form.Group>
                <Form.Group className="mb-1">
                  <TextInput
                    name="address"
                    label="Address"
                    placeholder="Address"
                    isRequired
                    requiredSign={true}
                  />
                </Form.Group>
                <Form.Group className="mb-1">
                  <TextAreaInput
                    name="additional_info"
                    label="Additional Details"
                    placeholder="Additional Details"
                  />
                </Form.Group>
                <div className="d-flex justify-content-center">
                  <ReCAPTCHA
                    style={{ marginTop: 5 }}
                    sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
                    onChange={(token: string | null) => {
                      setCaptchaToken(token);
                    }}
                  />
                </div>
                <Modal.Footer className="border-0 pt-0 justify-content-center">
                  <Button
                    className="modalSave-btn"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? "Saving..." : "Save"}
                  </Button>
                </Modal.Footer>
              </form>
            </FormProvider>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default JoinModal;
