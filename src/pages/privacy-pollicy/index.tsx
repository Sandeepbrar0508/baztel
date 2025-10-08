import React from 'react';
import images from '../../images/images';
import Image from "next/image";
import { Container, Row, Col } from 'react-bootstrap';
import CommonBanner from '@/components/common/CommonBanner';
import PersonalInformationSection from './_components/PersonalInformationSection';
import DataSecuritySection from './_components/DataSecuritySection';

const Index: React.FC = () => {
  return (
    <>
      <CommonBanner title='Privacy Policy' 
        // description=' Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa'
        description=''
        slug='privacy-pollicy'
        type='static'
      />
      <section className='privacy-outer'>
        <Container>
          <Row>
            <Col md={12}>
              <PersonalInformationSection/>
              <DataSecuritySection/>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Index;
