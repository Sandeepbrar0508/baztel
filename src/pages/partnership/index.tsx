import CommonBanner from '@/components/common/CommonBanner';
import images from '../../images/images';
import Image from "next/image";
import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import  PartnershipContent  from './_components/PartnershipContent';
import  PartnershipCard  from './_components/PartnershipCard';
import  JoinUsSection  from './_components/JoinUsSection';

const Index: React.FC = () => {
    return (
        <>
            <CommonBanner 
                title='Partnerships' 
                description=''   
                slug='partnership' 
                type='static'
            />
            <PartnershipContent />
            <PartnershipCard />
            <JoinUsSection />
        </>
    )
}

export default Index;
