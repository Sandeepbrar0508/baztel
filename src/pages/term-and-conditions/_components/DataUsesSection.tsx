import images from "../../../images/images";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const DataUsesSection = () => {
  return (
    <>
      <div className="privacy-title">Data Usage and Fair Use Policy</div>
      <p className="privacy-p">
        <b>General Policy</b>
      </p>
      <ul className="privacy-ul mb-5">
        <li>
          <img src={images.Rightarrow.src} alt="right-arrow" />
          <span>
            Our services are subject to a fair use policy to ensure all
            customers have access to reliable services.
          </span>
        </li>
        <li>
          <img src={images.Rightarrow.src} alt="right-arrow" />
          <span>
            Excessive or unreasonable use of data may result in reduced speeds
            or additional charges.
          </span>
        </li>
      </ul>
      <div className="privacy-title">Privacy</div>
      <p className="privacy-p mb-5">
        Your privacy is important to us. Please refer to our Privacy Policy for
        details on how we collect, use, and protect your personal information.
      </p>
      <div className="privacy-title">Data Retention</div>
      <p className="privacy-p">
        We are required by law to retain certain telecommunications data for a
        minimum of two years. This includes:
      </p>
      <ul className="privacy-ul">
        <li>
          <img src={images.Rightarrow.src} alt="right-arrow" />
          <span>
            Information about the subscriber (e.g., name, address, and other
            identification details).
          </span>
        </li>
        <li>
          <img src={images.Rightarrow.src} alt="right-arrow" />
          <span>Account, service, and device information.</span>
        </li>
        <li>
          <img src={images.Rightarrow.src} alt="right-arrow" />
          <span>The source and destination of communications.</span>
        </li>
        <li>
          <img src={images.Rightarrow.src} alt="right-arrow" />
          <span>The date, time, and duration of communications.</span>
        </li>
        <li>
          <img src={images.Rightarrow.src} alt="right-arrow" />
          <span>The type of communication or service used.</span>
        </li>
        <li>
          <img src={images.Rightarrow.src} alt="right-arrow" />
          <span>
            The location of equipment used in connection with the communication.
          </span>
        </li>
      </ul>
      <p className="privacy-p mb-5">
        We ensure that all retained data is encrypted and protected from
        unauthorized access. After the mandatory retention period, we will
        securely delete or anonymize your data.
      </p>
      <div className="privacy-title">Limitation of Liability</div>
      <ul className="privacy-ul mb-5">
        <li>
          <img src={images.Rightarrow.src} alt="right-arrow" />
          <span>
            BazTel is not liable for any indirect, incidental, or consequential
            damages arising from the use of our services.
          </span>
        </li>
        <li>
          <img src={images.Rightarrow.src} alt="right-arrow" />
          <span>
            Our liability is limited to the amount paid by you for the services
            in question.
          </span>
        </li>
      </ul>
      <div className="privacy-title">Changes to Terms</div>
      <p className="privacy-p mb-5">
        We may update these terms and conditions from time to time. Any changes
        will be posted on our website, and your continued use of our services
        constitutes acceptance of the updated terms.
      </p>
      <div className="privacy-title">Contact Us</div>
      <p className="privacy-p mb-1">
        If you have any questions or concerns about this Privacy Policy, please
        contact us at:
      </p>
      <p className="privacy-p">BazTel Pty Ltd</p>
      <h5 className="email-heading mb-5">
        <span>Email: </span>
        <a href="mailto:support@baztel.co" target="_blank" className="email-link">
        support@baztel.co
        </a>
      </h5>{" "}
    </>
  );
};

export default DataUsesSection;
