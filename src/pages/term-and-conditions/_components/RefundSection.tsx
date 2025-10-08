import images from '../../../images/images';
import Image from "next/image";
import Link from 'next/link';
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const RefundSection = () => {
    return (
        <>
              <div className="privacy-title">Refund Policy</div>
              <p className="privacy-p"><b>General Policy</b></p>
              <ul className="privacy-ul mb-5">
                <li>
                  <img src={images.Rightarrow.src} alt="right-arrow" />
                  <span>We are committed to providing quality services. If you are not satisfied with our services, you may be eligible for a refund under certain conditions.</span>
                </li>
              </ul>

              <p className="privacy-p"><b>Eligibility for Refunds</b></p>
              <ul className="privacy-ul mb-5">
                <li>
                  <img src={images.Rightarrow.src} alt="right-arrow" />
                  <span>Refunds are available for services that do not meet the consumer guarantees under the Australian Consumer Law (ACL).</span>
                </li>
                <li>
                  <img src={images.Rightarrow.src} alt="right-arrow" />
                  <span>You may request a refund if the service has a major problem, such as being unable to install or activate eSIM onto your phone, or the service being significantly different from the description.</span>
                </li>
                <li>
                  <img src={images.Rightarrow.src} alt="right-arrow" />
                  <span>If your travel plans are cancelled, you may also be eligible for a refund if the cancellation was due to circumstances beyond your control, such as natural disasters, government restrictions, or airline cancellations.</span>
                </li>
              </ul>

              <p className="privacy-p"><b>Process for Refunds</b></p>
              <ul className="privacy-ul mb-5">
                <li>
                  <img src={images.Rightarrow.src} alt="right-arrow" />
                  <span>To request a refund, please contact our customer service team with your account details and the reason for the refund request.</span>
                </li>
                <li>
                  <img src={images.Rightarrow.src} alt="right-arrow" />
                  <span>We will assess your request and, if eligible, process the refund within a reasonable timeframe.</span>
                </li>
              </ul>

              <p className="privacy-p"><b>Exclusions</b></p>
              <ul className="privacy-ul mb-5">
                <li>
                  <img src={images.Rightarrow.src} alt="right-arrow" />
                  <span>Refunds are not available for change of mind or if you fail to comply with our terms and conditions.</span>
                </li>
                <li>
                  <img src={images.Rightarrow.src} alt="right-arrow" />
                  <span>Any promotional or discounted services are non-refundable unless required by law.</span>
                </li>
              </ul>
        </>
    );
}

export default RefundSection;
