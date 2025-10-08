import Image from 'next/image';
import React from 'react';
import images from '../../../images/images';

const FacebookLoginComponent: React.FC = () => {
  const handleSubmit = async () => {
    const facebookLoginUrl = process.env.NEXT_PUBLIC_FACEBOOK_LOGIN_URL;
    if (facebookLoginUrl) {
      window.location.href = facebookLoginUrl;
    } else {
      console.error("Facebook login URL is not defined in environment variables.");
    }
  };

  return (
    <a className='cursur' onClick={handleSubmit}>
      <img src={images.Ss2.src} alt="ss2" />
      Facebook
    </a>
  );
};

export default FacebookLoginComponent;
