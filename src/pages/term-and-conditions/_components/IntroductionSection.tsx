import images from '../../../images/images';
import Image from "next/image";
import Link from 'next/link';
import React from 'react';
import { Container, Row, Col } from "react-bootstrap";

const IntroductionSection = () => {
    return (
        <>
               <div className="privacy-title">Introduction</div>
              <p className="privacy-p mb-5">
                Welcome to BazTel Pty Ltd (ACN 678 722 337). By using our services, you agree to comply with and be bound by the following terms and conditions. Please review them carefully.
              </p>

              <div className="privacy-title">Services</div>
              <p className="privacy-p mb-5">
                BazTel provides telecommunication services, including eSIMs for international roaming and 5G connectivity. Our services are subject to availability and may vary based on location and network conditions.
              </p>

              <div className="privacy-title">User Obligations</div>
              <ul className="privacy-ul mb-5">
                <li>
                  <img src={images.Rightarrow.src} alt="right-arrow" />
                  <span>You must provide accurate and complete information when registering for our services.</span>
                </li>
                <li>
                  <img src={images.Rightarrow.src} alt="right-arrow" />
                  <span>You are responsible for maintaining the confidentiality of your account information.</span>
                </li>
                <li>
                  <img src={images.Rightarrow.src} alt="right-arrow" />
                  <span>You agree not to use our services for any unlawful or prohibited activities.</span>
                </li>
              </ul>
        </>
    );
}

export default IntroductionSection;
