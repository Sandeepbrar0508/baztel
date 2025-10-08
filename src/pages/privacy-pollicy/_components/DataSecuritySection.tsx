import images from "../../../images/images";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const DataSecuritySection = () => {
  return (
    <>
      <div className="privacy-title">Data Security</div>
      <p className="privacy-p mb-5">
        We take reasonable steps to protect your personal information from
        misuse, interference, loss, unauthorized access, modification, or
        disclosure. This includes implementing physical, electronic, and
        managerial security measures.
      </p>

      <div className="privacy-title">Access and Correction</div>
      <p className="privacy-p mb-5">
        You have the right to access and correct your personal information held
        by us. We rely on you to update and correct your personal information.
        Our app and website allow you to modify your account profile. In the
        event our app and website does not permit you to update or correct
        certain information, you can contact us at the address described below
        to request that your information be modified.
      </p>

      <div className="privacy-title">Changes to this Privacy Policy</div>
      <p className="privacy-p mb-5">
        We may update this Privacy Policy from time to time. Any changes will be
        posted on our website, and we encourage you to review this policy
        periodically.
      </p>

      <div className="privacy-title">Contact Us</div>
      <p className="privacy-p mb-1">
        If you have any questions or concerns about this Privacy Policy, please
        contact us at:
      </p>
      <p className="privacy-p">BazTel Pty Ltd</p>
      <h5 className="email-heading mb-5">
        <span>Email: </span>{" "}
        <a href="mailto:support@baztel.co" target="_blank" className="email-link">
        support@baztel.co
        </a>
      </h5>

      {/* <div className="privacy-title">References to Standards</div>
      <p className="privacy-p">
        This policy is aligned with the following standards and regulations:
      </p>
      <ul className="privacy-ul">
        {[
          "Privacy Act 1988 (Cth)",
          "Australian Privacy Principles (APPs)",
          "Telecommunications Act 1997",
          "Telecommunications Consumer Protections Code (TCP Code)",
        ].map((item, index) => (
          <li key={index}>
            <img src={images.Rightarrow.src} alt="right-arrow" />
            <span>{item}</span>
          </li>
        ))}
      </ul> */}
    </>
  );
};

export default DataSecuritySection;
