import React, {useState} from 'react';
import Image from "next/image";
import images from '@/images/images';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { Form } from 'react-bootstrap';

const EditModal = () => {

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <div>
            <img onClick={()=> handleShow()} src={images.TableEditIcon.src} alt='img' />
            <Modal show={show} onHide={handleClose} size='lg' centered className='MainJoin-modal'>
        <Modal.Header className='border-0 pb-0' closeButton>
        </Modal.Header>
        <Modal.Body>
        <div className="joinModal-content">          
        <h5 className='main-heading'>Edit Payment Method</h5>
        <Form>
        <Form.Group className="mb-3">
            <Form.Label className='ms-2'>Card Number</Form.Label>
            <div className='paymentCardInput'
            ><Form.Control type="text" className='cardblank' placeholder="Name" />
            <img src={images.PaymentCard.src} alt='img'/>
            </div>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className='ms-2'>Card Holder Name</Form.Label>
            <Form.Control type="text" placeholder="1234 1234 1234 1234" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className='ms-2'>Card Expire</Form.Label>
            <Form.Control type="text" placeholder="MM/YY" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className='ms-2'>CVV</Form.Label>
            <Form.Control type="text" placeholder="123" />
          </Form.Group>
        </Form>
        </div>
        </Modal.Body>
        <Modal.Footer className='border-0 pt-0 justify-content-center'>
        <Button className='modalSave-btn'>
            Save 
          </Button>
        </Modal.Footer>
      </Modal>
        </div>
    )
}

export default EditModal;