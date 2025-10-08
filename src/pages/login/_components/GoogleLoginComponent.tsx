import React from 'react';
import Image from 'next/image';
import images from '../../../images/images';
const GoogleLoginComponent: React.FC = () => {
  const handleSubmit = async () => {
    const googleLoginUrl = process.env.NEXT_PUBLIC_GOOGLE_LOGIN_URL;
    if (googleLoginUrl) {
      window.location.href = googleLoginUrl;
    } else {
      console.error("Google login URL is not defined in environment variables.");
    }
  };

  return (
    <a className='cursur' onClick={handleSubmit}>
      <img src={images.Ss1.src} alt="ss1" />
      Google
    </a>
  );
};

export default GoogleLoginComponent;
