import React, { useEffect, useState } from 'react';
import { Col, FormLabel, Row } from 'react-bootstrap';
import Accordion from 'react-bootstrap/Accordion';
import { useSelector } from 'react-redux';
import { RootState } from "@/store/store";

const PersonalInformation = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const [first_name, setFirstName] = useState('');
  const [last_name, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [country_code, setCountryCode] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');

  useEffect(() => {
    if (user) {
      setFirstName(user.first_name || '');
      setLastName(user.last_name || '');
      setEmail(user.email || '');
      setCountryCode(user.country_code || '');
      setAddress(user.address || '');
      setPhone(user.phone_number || '');
      setCompany(user.company_name || '');
      setAdditionalInfo(user.additional_info || '');
    }
  }, [user]);



  return (
    <div>
      <Accordion.Item eventKey="0" className='m-0'>
        <Accordion.Header>Personal Information</Accordion.Header>
        <Accordion.Body className='px-0'>
          <Row className='gy-3 mx-0'>
            <Col md={6}>
              <div className='custom-form-data'>
                <div>
                  <FormLabel className='mb-0'>First Name</FormLabel>
                </div>
                <div>
                  :
                </div>
                <div>
                  <p className='mb-0'>{first_name}</p>
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div className='custom-form-data'>
                <div>
                  <FormLabel className='mb-0'>Last Name</FormLabel>
                </div>
                <div>:</div>
                <div>
                  <p className='mb-0'>{last_name}</p>
                </div>
              </div>
            </Col>

            <Col md={6}>
              <div className='custom-form-data'>
                <div>
                  <FormLabel className='mb-0'>Email</FormLabel>
                </div>

                <div>:</div>
                <div>
                  <p className='mb-0'>{email}</p>
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div className='custom-form-data'>
                <div>
                  <FormLabel className='mb-0'>Country Code</FormLabel>
                </div>

                <div>:</div>
                <div>
                  <p className='mb-0'>{country_code}</p>
                </div>
              </div>
            </Col>

            {user?.user_type == "Partner" && (
              <>
                <Col md={6}>
                  <div className='custom-form-data'>
                    <div>
                      <FormLabel className='mb-0'>Phone Number</FormLabel>
                    </div>

                    <div>:</div>
                    <div>
                      <p className='mb-0'>{phone}</p>
                    </div>
                  </div>
                </Col>
                <Col md={6}>
                  <div className='custom-form-data'>
                    <div>
                      <FormLabel className='mb-0'>Company Name</FormLabel></div>

                    <div>:</div>
                    <div>
                      <p className='mb-0'>{company}</p>
                    </div>
                  </div>
                </Col>
              </>
            )}

            <Col md={6}>
              <div className='custom-form-data'>
                <div>
                  <FormLabel className='mb-0'>Address</FormLabel>
                </div>

                <div>:</div>
                <div>
                  <p className='mb-0'>{address}</p>
                </div>
              </div>
            </Col>

            {user?.user_type == "Partner" && (
              <>
                <Col md={6}>

                  <div className='custom-form-data'>
                    <div>
                      <FormLabel className='mb-0'>Additional Info</FormLabel>
                    </div>

                    <div>:</div>
                    <div>
                      <p className='mb-0'>{additionalInfo}</p>
                    </div>
                  </div>
                </Col>
              </>
            )}
          </Row>
        </Accordion.Body>
      </Accordion.Item>
    </div>
  )
}

export default PersonalInformation