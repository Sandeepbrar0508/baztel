import Image from 'next/image';
import React from 'react';
import images from '../../../images/images';

const AppleLoginComponent: React.FC = () => {
  const handleSubmit = async () => {
    const appleLoginUrl = process.env.NEXT_PUBLIC_APPLE_LOGIN_URL;
    if (appleLoginUrl) {
      window.location.href = appleLoginUrl;
    } else {
      console.error("Apple login URL is not defined in environment variables.");
    }
  };

  return (
    <a className='cursur' onClick={handleSubmit}>
      <img src={images.apple.src} alt="apple" />
      Apple
    </a>
  );
};

export default AppleLoginComponent;
