import images from '../../../images/images';
import Image from "next/image";
import Link from 'next/link';
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const PersonalInformation = () => {
    return (
        <>
            <div className='privacy-title'>Introduction</div>
            <p className='privacy-p mb-5'>
                BazTel Pty Ltd (“we”, “our”, “us”) is committed to protecting your privacy. This Privacy Policy outlines how we collect, use, disclose, and protect your personal information in accordance with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs).
            </p>

            <div className='privacy-title'>Collection of Personal Information</div>
            <p className='privacy-p'>
                We collect personal information that is necessary for us to provide our services to you. This may include:
            </p>
            <ul className='privacy-ul mb-5'>
                {['Name',
                    'Contact details (e.g., phone number, email address)',
                    'Payment information',
                    'Usage data (e.g., call records, data usage)',
                    'Technical information (e.g., IP address, device information)'].map((item, index) => (
                        <li key={index}>
                            <img src={images.Rightarrow.src} alt='right-arrow' />
                            <span>{item}</span>
                        </li>
                    ))}
            </ul>
            <div className='privacy-title'>Use of Personal Information</div>
            <p className='privacy-p'>
                We use your personal information to:
            </p>
            <ul className='privacy-ul mb-5'>
                {['Provide and manage our services',
                    'Process payments and manage billing',
                    'Communicate with you about your account and our services',
                    'Improve our services and customer experience',
                    'Comply with legal and regulatory requirements'].map((item, index) => (
                        <li key={index}>
                            <img src={images.Rightarrow.src} alt='right-arrow' />
                            <span>{item}</span>
                        </li>
                    ))}
            </ul>

            <div className='privacy-title'>Disclosure of Personal Information</div>
            <p className='privacy-p'>
                We may disclose your personal information to:
            </p>
            <ul className='privacy-ul mb-5'>
                {['Service providers who assist us in delivering our services',
                    'Law enforcement agencies, and other government authorities as required by law',
                    'Regulatory bodies, as required by the Telecommunications Act 1997 and other relevant legislation'].map((item, index) => (
                        <li key={index}>
                            <img src={images.Rightarrow.src} alt='right-arrow' />
                            <span>{item}</span>
                        </li>
                    ))}
            </ul>
        </>
    );
}

export default PersonalInformation;
