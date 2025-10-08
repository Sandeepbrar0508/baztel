import images from '../../images/images';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Image from "next/image"; 
import DestinationSearch from '@/components/common/DestinationSearch';
import React from 'react';
import CommonBanner from '@/components/common/CommonBanner';

const Index: React.FC = () => {
  return (
    <>
      <CommonBanner title='Destinations' 
        description=''
        slug='all-destination'
        type='static'
        
        // description=' Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa'
      />
      <DestinationSearch pageType="destination" />
    </>
  );
}

export default Index;
