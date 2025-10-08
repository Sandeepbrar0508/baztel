import images from '@/images/images';
import React from 'react'
import { Container, Row, Col } from 'react-bootstrap';
function PromoCode( props:any) {
  const text = props?.dynamicData?.banner_description || '';
  const match = text.match(/(\d+)%/);

  const discount = match ? parseInt(match[1]) : null;
  return (
    <div>
        <Row>
            <Col md={12}>
                {/* <div className='offer-inner destination-offer-inner'>
                  <img src={props.buyImage} alt='off-text' className='img-fluid w-100 h-100'/> 
                </div> */}
                 <div className='offer-section' style={{background: `url(${props.buyImage}) center/100% no-repeat`, paddingTop: `50px`, backgroundRepeat:'no-repeat'}}>
                {/* <img className='offerwave' src={images.Offerwave.src} alt='offerwave' /> */}
                {/* <img className='coin1' src={images.Coin.src} alt='coin' />
                <img className='coin2' src={images.Coin.src} alt='coin' /> */}
                <div className='offer-inner destination-offer-inner'>
                  {discount ? <><h2><span className='five-text'>{discount}</span> <span className='percentage-sign'>%</span> <span className='off-text-outline'>off</span> on your first buy</h2>
                  <p>Promo Code: {props?.dynamicData?.banner_code?? ''}</p></>:
                  <><h2>No Discount available!</h2></>}
                </div>
              </div>
            </Col>
          </Row>
    </div>
  )
}

export default PromoCode