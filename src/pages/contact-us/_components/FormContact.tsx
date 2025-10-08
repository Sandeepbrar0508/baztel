import images from "../../../images/images";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import TextInput from "@/components/inputs/TextInput";
import EmailInput from "@/components/inputs/EmailInput";
import { useDispatch, useSelector } from "react-redux";
import TextAreaInput from "@/components/inputs/TextAreaInput";
import { sendContactUs } from "@/store/actions/contactusActions";
import { FormProvider, useForm } from "react-hook-form";
import { RootState, AppDispatch } from "../../../store/store";
import { verifyCaptcha } from '../../../store/actions/authActions';
import { useRouter } from "next/router";
import { showErrorToast } from "@/utils/toast";
import ReCAPTCHA from "react-google-recaptcha";

const FormContact = () => {
  const methods = useForm();
  const { handleSubmit, reset } = methods;
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const loading = useSelector((state: RootState) => state.auth.loading);
  const [captcha, setCaptchaToken] = useState<string | null>(null);

  const onSubmit = async (data: any) => {
    if (!captcha) {
      showErrorToast("reCAPTCHA is required to send message");
      return;
    }
    const captchaVerified = await dispatch(verifyCaptcha(captcha) as any);

    if (!captchaVerified) {
      showErrorToast("Captcha verification failed. Please try again.");
      return;
    }

    const body = data;
    const response = await dispatch(sendContactUs(body));
    if (typeof response !== "undefined") {
      reset();
      router.push({ pathname: "/contact-us" });
    }
  };
  return (
    <section className="contact-sec">
      <Container>
        <div className="contact-form">
          <Row>
            <Col
              md={4}
              sm={12}
              className="position-relative "
              style={{ height: "fit-content" }}
            >
              <img
                src={images.ContactLeft.src}
                alt="img"
                style={{ height: "auto" }}
                className="img-fluid"
              />
              <div className="contact-logo">
                <img src={images.Logo.src} alt="" />
              </div>
            </Col>
            <Col md={8} sm={12}>
              <div className="main-form">
                <h4>Send a Message</h4>
                <FormProvider {...methods}>
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <Row>
                      <Col md={6} sm={12}>
                        <TextInput
                          name="first_name"
                          label=""
                          placeholder="First Name"
                        />
                      </Col>
                      <Col md={6} sm={12}>
                        <TextInput
                          name="last_name"
                          label=""
                          placeholder="Last Name"
                        />
                      </Col>
                      <Col md={6} sm={12}>
                        <EmailInput name="email" label="" placeholder="Email" />
                      </Col>
                      <Col md={6} sm={12}>
                        <TextInput
                          name="phone_number"
                          label=""
                          placeholder="Phone No"
                          validation={{
                            pattern: {
                              value:
                                /^(\+\d{1,4}[-\s]?)?(\(?\d{1,5}\)?[-\s]?)?\d{1,15}$/,
                              message: "Please enter a valid phone number.",
                            },
                          }}
                        />
                      </Col>
                      <Col md={6} sm={12}>
                        <TextInput
                          name="device_model"
                          label=""
                          placeholder="Device Model *"
                          isRequired
                        />
                      </Col>
                      <Col md={6} sm={12}>
                        <TextInput
                          name="esim_iccid"
                          label=""
                          placeholder="eSIM ICCID *"
                          isRequired={true}
                        />
                      </Col>
                      <Col md={12}>
                        <TextAreaInput
                          name="message"
                          label=""
                          placeholder="Message *"
                          isRequired
                        />
                      </Col>
                    </Row>
                    <ReCAPTCHA
                      style={{ marginTop: 5 }}
                      sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
                      onChange={(token: string | null) => {
                        setCaptchaToken(token);
                      }}
                    />
                    <div className="form-btn">
                      <Button
                        type="submit"
                        className="login-btn view-btn login-page-btn text-center"
                        disabled={loading}
                      >
                        {loading ? "Sending..." : "Send Message"}
                      </Button>
                    </div>
                  </form>
                </FormProvider>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default FormContact;
