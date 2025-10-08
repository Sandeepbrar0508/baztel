import images from '../../images/images';
import Image from "next/image";
import Link from 'next/link';
import React, { useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';


const currentYear = new Date().getFullYear();
const Footer: React.FC = () => {
   return (
      <div>
         <section className='footer-custom'>
            <img className='footer-wave' src={images.Footerwave.src} style={{ height: "auto" }} alt='footer-wave' />
            <div className="footer-logo-container">
               <img className='footer-logo' src={images.Footerlogo.src} style={{ height: "auto" }} alt='footerlogo' />
            </div>
            <Container>
               <Row>
                  <Col md={12}>
                  <div className='footer-inner'>
                        <div className='footer-div'>
                           <div className='footer-title'>Popular Destinations</div>
                           <ul className="p-0">
                              <li><a href="/esim-plans/esim-usa">United States</a></li>
                              <li><a href="/esim-plans/esim-uk">United Kingdom</a></li>
                              <li><a href="/esim-plans/esim-africa">Africa</a></li>
                              <li><a href="/esim-plans/esim-asia">Asia</a></li>
                              <li><a href="/esim-plans/esim-europe">Europe</a></li>
                              <li><a className='view-all-btn' href="/all-destination">View all</a></li>
                           </ul>
                        </div>
                        <div className='footer-div'>
                           <div className='footer-title'>BazTel</div>
                           <ul className="p-0">
                              <li><a href="/contact-us">Contact Us</a></li>
                              <li><a href="/about">About Us</a></li>
                              <li><a href="/partnership">Partnership</a></li>
                           </ul>
                        </div>
                        <div className='footer-div'>
                           <div className='footer-title'>eSIM</div>
                           <ul className="p-0">
                              <li><a href="/what-an-esim">What is an eSIM</a></li>
                              <li><a href="/faq">FAQ</a></li>
                              <li><a href="/blog">Blog</a></li>
                           </ul>
                        </div>
                        {/* <div className='footer-div'>
                           <div className='footer-title'>Help</div>
                           <ul className="p-0">
                              <li><a href="#">Help Center</a></li>
                              <li><a href="#">Getting Started</a></li>
                              <li><a href="#">Plans and Payments</a></li>
                              <li><a href="#">Troubleshooting</a></li>
                              <li><a href="#">FAQ</a></li>
                           </ul>
                        </div> */}
                        <div className='footer-div'>
                           <div className='footer-title'>Follow Us</div>
                           <ul className="p-0 social-icon">
                              <li><a href="https://www.facebook.com/profile.php?id=61573413861283"><img src={images.Ficon1.src} alt='ficon1' />Facebook</a></li>
                              <li><a href="https://www.instagram.com/baztel.co/"><img src={images.Ficon2.src} alt='ficon2' />Instagram</a></li>
                              <li><a href="https://www.linkedin.com/company/baztel-co/"><img src={images.Ficon3.src} alt='ficon3' />LinkedIn</a></li>
                              {/* <li><a href="#"><img src={images.Ficon4.src} alt='ficon4' />Twitter/X</a></li> */}
                           </ul>
                        </div>
                     </div>
                     {/* <ul className='footer-ul'>
                        <li><Link href="/what-an-esim">What is an eSIM</Link></li>
                        <li><Link href='/about'>About Us</Link></li>
                        <li><Link href='/contact-us'>Contact Us</Link></li>
                        <li><Link href='/term-and-conditions'>Terms & Conditions</Link></li>
                        <li><Link href='/privacy-pollicy'>Privacy Policy</Link></li> 
                     </ul> */}
                     <hr className='custom-hr' />
            
                     <div className='footer-bottom'>
                        <ul className='footer-ul'>
                           <li>
                           <p className='copyright-text m-0'>
                              © {currentYear} BazTel All Rights Reserved.
                              <span className='designed-text'>Designed by <Link href='https://itechnolabs.ca'>https://itechnolabs.ca/</Link></span>
                           </p>
                           </li>
                           <li><Link href='/term-and-conditions'>Terms & Conditions</Link></li>
                           <li><Link href='/privacy-pollicy'>Privacy Policy</Link></li> 
                           {/* <li><Link href='/'>Cookie Preference</Link></li> */}
                        </ul>
                        <a href='#'><img src={images.Stripe.src} alt='stripe' /></a>
                     </div>

                     {/* <Button className='chat-icon'><img src={images.Chaticon.src} alt='chaticon' /></Button> */}
                  </Col>
               </Row>
            </Container>
         </section>
      </div>
   );
}

export default Footer;
