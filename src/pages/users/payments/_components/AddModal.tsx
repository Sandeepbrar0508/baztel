import React, { useState } from 'react';
import Image from "next/image";
import images from '@/images/images';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, useStripe, useElements, CardNumberElement, CardExpiryElement, CardCvcElement } from '@stripe/react-stripe-js';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { Form } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { createStripeCard } from '@/store/actions/stripeActions'; 
import { AppDispatch } from '@/store/store';

const stripePublicKey = process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY || "";
const stripePromise = loadStripe(stripePublicKey);

const cardElementOptions = {
  style: {
    base: {
      color: "#32325d",
      fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
      fontSmoothing: "antialiased",
      fontSize: "16px",
      "::placeholder": {
        color: "#aab7c4"
      }
    },
    invalid: {
      color: "#fa755a",
      iconColor: "#fa755a"
    }
  }
};

const AddPaymentForm = ({ handleClose }: { handleClose: () => void }) => {
  const stripe = useStripe();
  const elements = useElements();
  const dispatch = useDispatch<AppDispatch>();
  const [cardNumberError, setCardNumberError] = useState<string>('');
  const [cardExpiryError, setCardExpiryError] = useState<string>('');
  const [cardCvcError, setCardCvcError] = useState<string>('');
  const [generalError, setGeneralError] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerNameError, setCustomerNameError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setCardNumberError('');
    setCardExpiryError('');
    setCardCvcError('');
    setGeneralError('');
    setCustomerNameError('');

    if (!stripe || !elements) {
      return; 
    }

    if (!customerName.trim()) {
      setGeneralError("Customer name is required");
      return;
    }

    const cardNumberElement = elements.getElement(CardNumberElement);

    if (cardNumberElement) {

      const { token, error } = await stripe.createToken(cardNumberElement, {
        name: customerName,
      });

      if (error) {
        console.log(error)
        setGeneralError(error.message || "An unknown error occurred.");
      } else {
        dispatch(createStripeCard({
          name_on_card: customerName,
          token: token.id,
          card_last_four: token?.card?.last4,
          card_expiry_month: token?.card?.exp_month,
          card_expiry_year: token?.card?.exp_year
        }));
        handleClose();
      }
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <h5 className='main-heading'>Add Payment Method</h5>
      {generalError && <div className="text-danger mb-3">{generalError}</div>}

      <Form.Group className="mb-3">
        <Form.Label className='ms-2'>Card Holder Name</Form.Label>
        <Form.Control
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Enter your name"
        />
        {customerNameError && <div className="text-danger mt-1">{customerNameError}</div>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label className='ms-2'>Card Number</Form.Label>
        <div className='paymentCardInput'>
          <CardNumberElement options={cardElementOptions} className='form-control' />
        </div>
        {cardNumberError && <div className="text-danger mt-1">{cardNumberError}</div>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label className='ms-2'>Expiry Date</Form.Label>
        <div className='paymentCardInput'>
          <CardExpiryElement options={cardElementOptions} className='form-control' />
        </div>
        {cardExpiryError && <div className="text-danger mt-1">{cardExpiryError}</div>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label className='ms-2'>CVV</Form.Label>
        <div className='paymentCardInput'>
          <CardCvcElement options={cardElementOptions} className='form-control' />
        </div>
        {cardCvcError && <div className="text-danger mt-1">{cardCvcError}</div>}
      </Form.Group>

      <Modal.Footer className='border-0 pt-0 justify-content-center'>
        <Button type="submit" className='modalSave-btn' disabled={!stripe}>
          Save
        </Button>
      </Modal.Footer>
    </Form>
  );
};

const AddModal = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <div>
      <button onClick={handleShow} className='add-btn border-0 bg-transparent gap-2 d-flex align-items-center' style={{ color: "#7E75F1", textDecoration: "underline" }}>
        <img src={images.AddIcon.src} alt='img' />
        Add New
      </button>
      <Modal show={show} onHide={handleClose} size='lg' centered className='MainJoin-modal'>
        <Modal.Header className='border-0 pb-0' closeButton />
        <Modal.Body>
          <div className="joinModal-content">
            <Elements stripe={stripePromise}>
              <AddPaymentForm handleClose={handleClose} />
            </Elements>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default AddModal;
