import React from 'react';
import images from '../../images/images';
import Image from "next/image"; 
import { Container, Row, Col } from 'react-bootstrap';
import ConnectingSection from './_components/ConnectingSection';
import ChooseSection from './_components/ChooseSection';
import CommonBanner from '@/components/common/CommonBanner';

const Index: React.FC = () => {
  return (
    <>      
    <CommonBanner title='About Us' 
      description='' 
      slug='about'
      type='static'
      // description=' Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa' 
    />
    <ConnectingSection/>
    <ChooseSection />
    </>
  );
}

export default Index;
