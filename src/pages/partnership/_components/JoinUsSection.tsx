import React, { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import images from "../../../images/images";
import Image from "next/image";
import JoinModal from "./JoinModal";

const JoinUsSection = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <div>
      <section className="partnerJoin-sec">
        <Container>
          <Row className="d-flex justify-content-center">
            <Col md={8}>
              <div className="about-div about-expertise-div text-center partnerJoin">
               <img
                  className="ewave1"
                  style={{ width: "auto", height: "auto" }}
                  src={images.Ewave1.src}
                  alt="ewave1"
                />
               <img
                  className="ewave2"
                  style={{ width: "auto", height: "auto" }}
                  src={images.Ewave2.src}
                  alt="ewave2"
                />
                <div className="about-title1 choose-bz">Join us at BazTel</div>
                <p className="p-about">
                  Let’s grow together while providing a top-notch travel
                  connectivity solution!
                </p>
                <JoinModal />
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default JoinUsSection;
