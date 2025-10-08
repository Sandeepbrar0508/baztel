import images from '../../../images/images';
import Image from "next/image"; 
import Link from 'next/link';
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Plansection: React.FC = () => {
  return (
    <section className='section-space plan-section pb-4'>
      <Container>
        <Row>
          <Col md={8} className="offset-md-2 col-sm-12">
            <div className='main-title'>Customer Benefit</div>
            {/* <p className='p-text'>It is a long established fact that a reader will be distracted</p> */}
          </Col>
        </Row>

        <Row className='mt-3 mb-0 custom-row'>
           <Col md={12}>
              <div className='table-responsive plan-table-reponsive'>
              <table className="table plan-table">
                <thead className="thead-dark">
                  <tr>
                    <th scope="col">Feature</th>
                    <th scope="col">BazTel eSIM</th>
                    <th scope="col">Traditional SIM</th>
                    <th scope="col">Other eSIM Providers</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Instant Activation</th>
                    <td><img src={images.Tick1.src} alt='Tick1' />Yes</td>
                    <td><img src={images.Cross.src} alt='cross' />No (Requires store
                      visit)</td>
                    <td><img src={images.Exclamation.src} alt='exclamation' />Varies</td>
                  </tr>
                  <tr>
                    <th scope="row">Global Coverage</th>
                    <td><img src={images.Earth.src} alt='earth' />190+ Countries</td>
                    <td><img src={images.Cross.src} alt='cross' />Limited</td>
                    <td><img src={images.Exclamation.src} alt='exclamation' />Some Regions</td>
                  </tr>
                  <tr>
                    <th scope="row">Affordable Plans</th>
                    <td><img src={images.Tag.src} alt='tag' />Flexible Pricing</td>
                    <td><img src={images.Cross.src} alt='cross' />Roaming Fees</td>
                    <td><img src={images.Exclamation.src} alt='exclamation' />Expensive</td>
                  </tr>
                  <tr>
                    <th scope="row">No Physical SIM
                    Needed</th>
                    <td><img src={images.Tick1.src} alt='Tick1' />Yes</td>
                    <td><img src={images.Cross.src} alt='cross' />No</td>
                    <td><img src={images.Tick1.src} alt='Tick1' />Yes</td>
                  </tr>
                  <tr>
                    <th scope="row">24/7 Support</th>
                    <td><img src={images.Tick1.src} alt='Tick1' />Yes</td>
                    <td><img src={images.Cross.src} alt='cross' />No</td>
                    <td><img src={images.Exclamation.src} alt='exclamation' />Limited</td>
                  </tr>
                </tbody>
              </table>
              </div>
           </Col>
        </Row>

      </Container>
    </section>
  );
}

export default Plansection;
