import images from '../../../images/images';
import Image from "next/image";
import Link from 'next/link';
import React from 'react';

import { Container, Row, Col } from 'react-bootstrap';

const BillingSection = () => {
    return (
        <>
             <div className="privacy-title">Payment and Billing</div>
              <ul className="privacy-ul mb-5">
                <li>
                  <img src={images.Rightarrow.src} alt="right-arrow" />
                  <span>Our services are provided on a prepaid basis. You must pay for the services in advance before usage.</span>
                </li>
                <li>
                  <img src={images.Rightarrow.src} alt="right-arrow" />
                  <span>Payments can be made through our website or authorized payment channels.</span>
                </li>
                <li>
                  <img src={images.Rightarrow.src} alt="right-arrow" />
                  <span>Prepaid credits are non-refundable and must be used within the validity period specified at the time of purchase.</span>
                </li>
                <li>
                  <img src={images.Rightarrow.src} alt="right-arrow" />
                  <span>We reserve the right to suspend or terminate your service if your prepaid balance is insufficient to cover the charges.</span>
                </li>
              </ul>
        </>
    );
}

export default BillingSection;
