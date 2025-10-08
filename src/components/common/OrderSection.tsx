import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import Checkbox from "@mui/material/Checkbox";
import { useStripe, Elements,useElements, } from '@stripe/react-stripe-js';
import { loadStripe } from "@stripe/stripe-js";
import { useRouter } from "next/router";
import useCardList from "@/hocks/useCardList";
import { AppDispatch, RootState } from "@/store/store";
import AddPaymentForm from "@/components/common/AddPaymentForm";
import { payWithStripeCard, saveConfirmedPayment, updatePaymentStatus } from "@/store/actions/stripeActions";
import { applyPromoCode } from "@/store/actions/authActions";
import images from "@/images/images";
import { showErrorToast, showSuccessToast } from "../../utils/toast";
import { activateTopUp } from "@/store/actions/packageActions";
import { Divider } from "@mui/material";

const stripePublicKey = process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY || "";

const stripePromise = loadStripe(stripePublicKey);

interface PackageData {
  id: number;
  duration: string;
  durationUnit: string;
  markup_retail_price: number;
  markup_retail_price_aud: number;
  name: string;
  packageCode: string;
  plan_price: number;
  plan_duration_type: string;
  plan_currency: string;
}

interface OrderSectionProps {
  packageData: PackageData;
  orderCount: number;
  packageType?: string;
}

const OrderSection: React.FC<OrderSectionProps> = ({
  packageData,
  orderCount,
  packageType,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [count, setOrderCount] = useState(1);
  const router = useRouter();
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null); // Changed to hold the selected card ID
  const [isLoading, setIsLoading] = useState(false);
  const originalPrice = (packageData?.plan_price * orderCount).toFixed(2);
  const plan_currency = (packageData?.plan_currency);
  const validPlanPrice = packageData?.plan_price ?? 0;
  const validOrderCount = orderCount > 0 ? orderCount : 1;
  const initialTotalPrice = validPlanPrice * validOrderCount;
  const [totalPrice, setTotalPrice] = useState(initialTotalPrice);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [commission, setCommission] = useState(0);
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);
  const [isPromoApplied, setIsPromoApplied] = useState(false);
  const auth = useSelector((state: RootState) => state.auth.token);
  const user = useSelector((state: RootState) => state.auth.user);
  const [page, setPage] = useState(1);
  const limit = 10;
  const isDisabled = !auth;

  const { cards, loading, error, total } = useCardList(page, limit);
  const stripe = useStripe();
  const elements = useElements();

  const handlePromoCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPromoCode(e.target.value);
  };

  const toggleForm = () => {
    setShowPaymentForm((prev) => !prev);
  };

  const handleCardSelect = (cardId: string) => {
    setSelectedCardId(selectedCardId === cardId ? null : cardId);
  };

  const handlePayNow = async () => {
    try {

      if (!stripe || !elements) return;

      if (selectedCardId) {
        setIsLoading(true);
        const response = await dispatch(
          payWithStripeCard({
            card_id: selectedCardId,
            plan_id: packageData.id,
            packageType: packageType,
            order_count: orderCount,
            referral:isPromoApplied,
            referred_code: promoCode,
            currency:plan_currency,
            // original_price: originalPrice,
            // discount: discount,
            // discountPercentage: discountPercentage,
            // commission: commission,
            // paid_amount: totalPrice,
          })
        );
        if (response?.success) {
          const paymentIntentResponse = response.responseData;

          if (paymentIntentResponse?.status === 'requires_action' || paymentIntentResponse?.status === 'requires_source_action') {

            const { error, paymentIntent: confirmedPaymentIntent } = await stripe.confirmCardPayment(paymentIntentResponse.payment_intent_client_secret);

            if (error) {
              if (paymentIntentResponse.id) {
                await dispatch(updatePaymentStatus(paymentIntentResponse?.id, 'Failed'));
              }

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

              }
            } else {
              setIsLoading(false);
            }
       } else if (paymentIntentResponse?.status === 'manual_verify') {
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
          }else{
            showErrorToast("Payment failed. Please try again.");
            if (paymentIntentResponse.id) {
              await dispatch(updatePaymentStatus(paymentIntentResponse?.id, 'Failed'));
            }
            setIsLoading(false);
          }

        }
      } else {
        showErrorToast("No card selected");
      }
    } catch (error) {
      showErrorToast("Failed to process payment:");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePromoCode = async () => {
    if (isPromoApplied) {
      setPromoCode("");
      setDiscount(0);
      setDiscountPercentage(0);
      setCommission(0);
      setTotalPrice(packageData?.plan_price * orderCount); // Reset price
      setIsPromoApplied(false);
    } else {

      if (promoCode) {
        setIsApplyingPromo(true);
        try {
          const response = await dispatch(
            applyPromoCode({
              code: promoCode,
              amount: originalPrice,
              plan_currency: packageData?.plan_currency,
              order_count: orderCount,
              plan_id: packageData?.id,
            })
          );

          if (response) {
            setDiscount(response.discount_amount || 0);
            // setCommission(response.commission || 0);
            // setDiscountPercentage(response.discount_percentage || 0);
            setTotalPrice(response.discounted_price || packageData?.plan_price * orderCount);
            setIsPromoApplied(true);
          } else {
            setDiscount(0);
            // setDiscountPercentage(0);
            // setCommission(0);
          }
        } catch (error) {
          setDiscount(0);
          // setDiscountPercentage(0);
          // setCommission(0);
        } finally {
          setIsApplyingPromo(false);
        }
      }
    }
  };
  
  useEffect(() => {
    if (packageData?.plan_price) {
      const updatedPrice = (packageData.plan_price * orderCount);
      setTotalPrice(updatedPrice);
    }
  }, [packageData, orderCount]);


  return (
    <div className="col-md-6 col-sm-12">
      <div className="your-detail-sec">
        <h2 className="mt-2">Your Order</h2>
        <div className="yourdetail-product">
          <ul className="list-unstyled">
            <li className="d-flex justify-content-between">
              <span>Product</span> <span>Subtotal</span>
            </li>
            <li className="d-flex justify-content-between light gap-2">
              <span>
                {packageData?.name} × {orderCount}
              </span>
              <span className="text-nowrap">
                {packageData?.plan_currency} $
                {originalPrice}{" "}
              </span>
            </li>
            <li className="d-flex justify-content-between color">
              <span>Subtotal</span>
              <span>
                {packageData?.plan_currency} $
                {originalPrice}{" "}
              </span>
            </li>
            <li className="d-flex justify-content-between light gap-2">
              <div className="position-relative promo-box w-100">
                <input
                  type="text"
                  id="promo-code"
                  className="form-control"
                  placeholder="Promo Code"
                  value={promoCode}
                  onChange={handlePromoCodeChange}
                  disabled={isPromoApplied}
                />
                <span>
                  <button className="btn promo-input" onClick={isApplyingPromo ? undefined : handlePromoCode}>
                    {isApplyingPromo ? (
                      <div
                        className="spinner-border text-primary spinner-border-sm"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                    ) : isPromoApplied ? (
                      "Remove"
                    ) : (
                      "Apply"
                    )}
                  </button>
                </span>
              </div>
            </li>
            {discount > 0 && (

              <li className='d-flex align-items-center justify-content-between'>
                <span>Discount</span> <span className="text-success fw-semibold"> - ${discount}</span>
              </li>
            )}
          </ul>
          <div className="text-muted mt-3 p-3 text-end">
            <span style={{fontSize: "12px", color: "#989898"}}>
              {packageData?.plan_currency === "AU" ? (
                <span>
                  All payments are in AUD. Total price includes GST.
                </span>
              ) : (
                <span>
                  All payments are in USD.
                </span>
              )}
            </span>
          </div>
          <div className="totalPrice-btn">
            <span>Total Price {packageData?.plan_currency === "AU" && "(Includes GST)"}</span>{" "}
            <span>
              {packageData?.plan_currency} $
              {totalPrice ?? originalPrice}  {/* Display the updated total price */}
            </span>
          </div>
        </div>

        {auth && cards.length > 0 ? (
          <div className="credit-card mt-3">
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap">
              <span>Card</span>
              <a className="toggle-link text-primary" onClick={toggleForm}>
                <img src={images.AddIcon.src} alt="Add Icon" />{" "}
                {showPaymentForm ? "Card List" : "Add New Card"}
              </a>
            </div>

            {showPaymentForm ? (
              <div className="creditcard-detail">
                <span>
                  Pay with your credit card via Stripe.
                </span>
                {packageData?.id && packageData?.plan_currency ? (
                  <Elements stripe={stripePromise}>
                    <AddPaymentForm
                      email={user?.email || ""}
                      plan={packageData?.id}
                      orderCount={orderCount}
                      referral={isPromoApplied}
                      referred_code={promoCode}
                      discount={discount}
                      discountPercentage ={discountPercentage}
                      commission={commission}
                      original_price={originalPrice}
                      paid_amount={totalPrice}
                      packageType={packageType}
                      disabled={isDisabled}
                      currency={packageData?.plan_currency}
                    />
                  </Elements>
                  ) : (
                  <div className="text-center">Loading...</div>
                )}
              </div>
            ) : (
              <div className="creditcard-detail">
                <span>Please choose an account</span>
                {cards.map((card, index) => (
                  <div className="col mt-4" key={index}>
                    <div className="d-flex justify-content-between align-items-center">
                      <label>
                        <img src={images.CARD.src} alt="Card Image" />{" "}
                        {card.bankName} - {card.card_digit}
                      </label>
                      <Checkbox
                        checked={selectedCardId === card.id} // Check if this card is selected
                        onChange={() => handleCardSelect(card.id)} // Set card ID when selected
                        inputProps={{ "aria-label": "controlled" }}
                      />
                    </div>
                  </div>
                ))}
                <button
                  className="placeorder-btn"
                  onClick={handlePayNow}
                  disabled={!stripePromise || isDisabled || isLoading}
                >
                  {isLoading ? "Processing..." : "Place Order"}
                </button>
              </div>
            )}
          </div>
        ) : (
            <div className="credit-card">
              <p></p>
              <div className="creditcard-detail">
                <span>
                  Pay with your credit card via Stripe. All amounts are in {packageData?.plan_currency}.
                </span>
                {packageData?.id && packageData?.plan_currency ? (
                <Elements stripe={stripePromise}>
                  <AddPaymentForm
                    email={user?.email || ""}
                    plan={packageData?.id}
                    orderCount={orderCount}
                    referral={isPromoApplied}
                    referred_code={promoCode}
                    discount={discount}
                    discountPercentage ={discountPercentage}
                    commission={commission}
                    original_price={originalPrice}
                    paid_amount={totalPrice}
                    packageType={packageType}
                    disabled={isDisabled}
                    currency={packageData?.plan_currency}
                    
                  />
                </Elements>
                ) : (
                  <div className="text-center">Loading...</div>
                )}
              </div>
            </div>
          
        )}
      </div>
    </div>
  );
};

export default OrderSection;
