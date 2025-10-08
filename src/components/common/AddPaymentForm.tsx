import React, { useState } from 'react';
import { Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/router";
import { useStripe, useElements, CardNumberElement, CardExpiryElement, CardCvcElement } from '@stripe/react-stripe-js';
import { makePaymentIntent, saveConfirmedPayment,updatePaymentStatus } from '@/store/actions/stripeActions';
import { AppDispatch, RootState } from "@/store/store";
import { activateTopUp } from "@/store/actions/packageActions";
import { showErrorToast, showSuccessToast } from '../../utils/toast';

const cardElementOptions = {
  style: {
    base: {
      color: "#32325d",
      fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
      fontSmoothing: "antialiased",
      fontSize: "16px",
      "::placeholder": { color: "#aab7c4" },
    },
    invalid: { color: "#fa755a", iconColor: "#fa755a" }
  }
};

interface AddPaymentFormProps {
  email: string;
  plan: number;
  orderCount: number;
  referral?: boolean;
  referred_code?: string;
  packageType?: string;
  disabled: boolean;
  discount?: number;
  discountPercentage?: number;
  commission?: number;
  original_price?: string;
  paid_amount?: number;
  currency?: string;
}

const AddPaymentForm: React.FC<AddPaymentFormProps> = ({ email, plan, orderCount, referred_code,referral,currency, packageType, disabled }) => {
  const stripe = useStripe();
  const elements = useElements();
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const [errors, setErrors] = useState({
    cardNumberError: '',
    cardExpiryError: '',
    cardCvcError: '',
    generalError: '',
    customerNameError: ''
  });
  const [customerName, setCustomerName] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({
      cardNumberError: '',
      cardExpiryError: '',
      cardCvcError: '',
      generalError: '',
      customerNameError: ''
    });

    if (!stripe || !elements) return;

    if (!customerName) {
      setErrors(prev => ({ ...prev, customerNameError: 'Card Holder Name is required' }));
      return;
    }

    const cardNumberElement = elements.getElement(CardNumberElement);

    if (cardNumberElement) {
      try {
        const { token, error } = await stripe.createToken(cardNumberElement, { name: customerName });

        if (error) {
          const errorType = 'general';
          setErrors(prev => ({ ...prev, [`${errorType}Error`]: error.message || 'An error occurred.' }));
          return;
        }

        if (token) {
          setIsLoading(true);
          const response = await dispatch(makePaymentIntent({
            name_on_card: customerName,
            token: token.id,
            card_last_four: token?.card?.last4,
            card_expiry_month: token?.card?.exp_month,
            card_expiry_year: token?.card?.exp_year,
            plan_id: plan,
            packageType: packageType,
            order_count: orderCount,
            referral: referral,
            referred_code: referred_code,
            currency: currency,
            // discount: discount,
            // discountPercentage: discountPercentage,
            // commission: commission,
            // original_price: original_price,
            // paid_amount: paid_amount,
          }));

          if (response?.success) {
            const paymentIntentResponse = response.responseData;

            if (paymentIntentResponse?.status === 'requires_action' || paymentIntentResponse?.status === 'requires_source_action') {

              const { error, paymentIntent: confirmedPaymentIntent } = await stripe.confirmCardPayment(paymentIntentResponse.payment_intent_client_secret);

    
              if (error) {
                if (paymentIntentResponse.id) {
                  await dispatch(updatePaymentStatus(paymentIntentResponse?.id, 'Failed'));
                }
                console.error('3D Secure authentication failed:', error.message);
                setErrors(prev => ({ ...prev, generalError: '3D Secure authentication failed. Please try again.' }));
                showErrorToast('3D Secure authentication failed. Please try again.');
                setIsLoading(false);
                return;
              }
              
              if (confirmedPaymentIntent?.status === 'succeeded') {
                const paymentId = confirmedPaymentIntent.id;

                try {
                  // Save the confirmed payment in the backend
                  const savedPayment = await dispatch(saveConfirmedPayment(paymentId));

                  if (paymentId && packageType === 'top-up') {
                    const response = await dispatch(activateTopUp());
                    router.push('/users/dashboard');
                  }

                  if (packageType === 'new-sim') {
                    const navigateTo = () => {
                      return paymentId ? '/users/barcode' : '/users/topup-esim';
                    };
                    router.push(navigateTo());
                  }
                } catch (error) {
                  setErrors(prev => ({ ...prev, generalError: 'Failed to save payment. Please contact support.' }));
                }
              } else {
                setErrors(prev => ({ ...prev, generalError: 'Payment confirmation failed. Please try again.' }));
                setIsLoading(false);
              }
            }
            else if (paymentIntentResponse?.status === 'manual_verify') {
              const paymentId = paymentIntentResponse.id;
                if (paymentId && packageType === 'top-up') {
                  const response = await dispatch(activateTopUp());
                  router.push('/users/dashboard');
                }
  
                if (packageType === 'new-sim') {
                  const navigateTo = () => {
                    return paymentId ? '/users/barcode' : '/users/topup-esim';
                  };
                  router.push(navigateTo());
                }
            }
            else{
              showErrorToast("Payment failed. Please try again.");
              if (paymentIntentResponse.id) {
                await dispatch(updatePaymentStatus(paymentIntentResponse?.id, 'Failed'));
              }
              setIsLoading(false);
            }
          }
        }
      } catch (error: any) {
        console.error('An unexpected error occurred:', error.message);
        setErrors(prev => ({ ...prev, generalError: 'An unexpected error occurred. Please try again.' }));
        showErrorToast('An unexpected error occurred. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      {errors.generalError && <div className="text-danger mb-3">{errors.generalError}</div>}
      <Form.Group className="mt-4">
        <Form.Control
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Card Holder Name"
        />
        {errors.customerNameError && <div className="text-danger mt-1">{errors.customerNameError}</div>}
      </Form.Group>

      <Form.Group className="mt-4">
        <CardNumberElement options={cardElementOptions} className='form-control' />
        {errors.cardNumberError && <div className="text-danger mt-1">{errors.cardNumberError}</div>}
      </Form.Group>

      <Form.Group className="mt-4">
        <CardExpiryElement options={cardElementOptions} className='form-control' />
        {errors.cardExpiryError && <div className="text-danger mt-1">{errors.cardExpiryError}</div>}
      </Form.Group>

      <Form.Group className="mt-4">
        <CardCvcElement options={cardElementOptions} className='form-control' />
        {errors.cardCvcError && <div className="text-danger mt-1">{errors.cardCvcError}</div>}
      </Form.Group>

      <span>Your personal data will be used for processing your order, as described in our
        <a href="/privacy-pollicy" className="color-scheme ms-1" target="_blank" rel="noopener noreferrer">
          Privacy Policy.
        </a>
      </span>
      <div className="form-check mt-3 mb-3">
        <input className="form-check-input" type="checkbox" required />
        <label className="form-check-label">
          I agree to the website's
          <a href="/term-and-conditions" className="color-scheme ms-1" target="_blank" rel="noopener noreferrer">
             Terms & Conditions.</a>
        </label>
      </div>

      <Button type="submit" className='modalSave-btn' disabled={!stripe || disabled || isLoading}>
        {isLoading ? 'Processing...' : 'Place Order'}
      </Button>
    </Form>
  );
};

export default AddPaymentForm;
