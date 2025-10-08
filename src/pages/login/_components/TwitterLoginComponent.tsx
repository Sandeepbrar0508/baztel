import React from 'react';
import images from '../../../images/images';
import Image from 'next/image';

const TwitterLoginComponent:React.FC = () => {
  const handleSubmit = async () => {
    const twitterLoginUrl = process.env.NEXT_PUBLIC_TWITTER_LOGIN_URL;
    if (twitterLoginUrl) {
      window.location.href = twitterLoginUrl;
    } else {
      console.error("Twitter login URL is not defined in environment variables.");
    }
  } 
  return (
    <a className='cursur'  onClick={handleSubmit} ><img src={images.Ss3.src} alt='ss2' />Twitter</a>
  );
};

export default TwitterLoginComponent;