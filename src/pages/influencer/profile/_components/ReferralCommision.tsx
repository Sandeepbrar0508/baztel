import React, { useEffect, useState } from 'react';
import { Col, FormLabel, Row } from 'react-bootstrap';
import Accordion from 'react-bootstrap/Accordion';
import { useSelector,useDispatch } from 'react-redux';
import { RootState, AppDispatch } from "@/store/store";
import {
  getReferralCommission,
} from "@/store/actions/influencerActions";

const ReferralCommission = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const [commission, setCommission] = useState('');
  const [discount, setDiscount] = useState('');

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const data = await dispatch(getReferralCommission());
        if(data){
            setCommission(data.commissionPercentage);
            setDiscount(data.discountPercentage);
        }
        
      } catch (error) {
        console.error("Error fetching referral commission:", error);
      }
    };

    fetchStatus();
  }, [dispatch]);


  return (
    <div>
        <Accordion.Item eventKey="0" className='m-0'>
        <Accordion.Header>Commission Information</Accordion.Header>
        <Accordion.Body>
          <Row>
            <Col lg={6}>
            <div className="personalInformation-detail d-flex align-items-center mb-0">
                <FormLabel className='mb-0 personal-label'>Commission Percentage</FormLabel>
                <div>:</div>
                <p className='mb-0'>{commission} %</p>
            </div>
            </Col>
            <Col lg={6}>
            <div className="personalInformation-detail d-flex align-items-center mb-0">
                <FormLabel className='mb-0 personal-label'>Discount Percentage</FormLabel>
                <div>:</div>
                <p className='mb-0'>{discount} %</p>
            </div>
            </Col>
          </Row>
        </Accordion.Body>
      </Accordion.Item>
    </div>
  )
}

export default ReferralCommission