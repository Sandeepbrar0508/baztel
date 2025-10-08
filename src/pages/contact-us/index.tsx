import CommonBanner from '@/components/common/CommonBanner';
import images from '../../images/images';
import Image from "next/image";
import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import FormContact from './_components/FormContact';
import TopSection from './_components/TopSection';
const Index: React.FC = () => {
  return (
    <>
      <CommonBanner title='Contact Us' 
        description=''
        slug='contact-us'
        type='static'
        // description=' Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa'
      />
      <TopSection/>
      <FormContact/> 
    </>
  )
}

export default Index;
