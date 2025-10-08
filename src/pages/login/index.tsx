import React, { useState } from 'react';
import Tabs from 'react-bootstrap/Tabs';
import Tab from 'react-bootstrap/Tab';
import Link from 'next/link';
import Image from "next/image";
import images from '../../images/images';
import LoginTab from './_components/LoginTab';
import SignupTab from './_components/SignupTab';

const Login = () => {
  const [activeTab, setActiveTab] = useState<string>('Login');

  // Handlers for switching tabs
  const goToSignupTab = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    event.preventDefault();
    setActiveTab('Signup');
  };

  const goToLoginTab = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    event.preventDefault();
    setActiveTab('Login');
  };

  return (
    <div>
      <div className='Login-outer'>
        <Link className='go-back' href="/">
          <span><img src={images.Arrow.src} alt='arrow' /></span>Go Back
        </Link>
        <div className='login-inner'>
          <Tabs
            activeKey={activeTab}
            onSelect={(k) => setActiveTab(k || 'Login')}
            id="uncontrolled-tab-example"
            className="loginsignup-tabs"
          >
            <Tab eventKey="Login" title="Login">
              <LoginTab goToSignupTab={goToSignupTab} />
            </Tab>
            <Tab className='justify-content-center' eventKey="Signup" title="Sign Up">
              <SignupTab goToLoginTab={goToLoginTab} />
            </Tab>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

Login.useAuthLayout = true;

export default Login;
