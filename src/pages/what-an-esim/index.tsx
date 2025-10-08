import React from 'react';
import images from '../../images/images';
import Image from "next/image";
import { Container, Row, Col } from 'react-bootstrap';
import CommonBanner from '@/components/common/CommonBanner';
import WhatIsOurOffer from './_components/what-is-our-offer';
import WhatAnEsim from './_components/what-an-esim';

const Index: React.FC = () => {
    return (
        <>
            <CommonBanner title='What is an eSIM'
                description='Discover the Future of Connectivity with BazTel’s eSIM'
                slug='what-an-esim'
                type='static'
            />

            {/* what an esim section */}
            <WhatAnEsim />
            {/* what an esim section */}
            <WhatIsOurOffer />
        </>
    );
}

export default Index;
