import { handleApiResponse } from '../../utils/apiHandler';
import {
  setStripeCards,
  setActiveCard,
  addStripeCard,
  deleteStripeCard,
  setStripeCardLoading,
  setTotalStripeCard

} from '../slices/stripeCardSlice';
import { setTransactions, setTransactionsLoading, setTransactionsError, setTotalTransactions } from '../slices/transactionsSlice';
import { showErrorToast, showSuccessToast } from '../../utils/toast';
import { AppDispatch, RootState } from '../store';
import { getAuthToken } from '@/utils/auth';
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const appUrl = process.env.NEXT_PUBLIC_APP_URL;


interface CreateStripeCardParams {
  name_on_card: string;
  token: string;
  card_last_four?: string;
  card_expiry_month?: number;
  card_expiry_year?: number;
}

interface makePaymentIntentParams {
  name_on_card: string;
  token: string;
  card_last_four?: string;
  card_expiry_month?: number;
  card_expiry_year?: number;
  plan_id?: number;
  packageType?: string;
  order_count?: number;
  referral?: boolean;
  referred_code?: string;
  discount?: number;
  discountPercentage?: number;
  commission?: number;
  original_price?: string;
  paid_amount?: number;
  currency?: string;
}

interface payWithStripeParams {
  card_id: string;
  plan_id?: number;
  order_count?: number;
  packageType?: string;
  referral?: boolean;
  referred_code?: string;
  discount?: number;
  discountPercentage?: number;
  commission? : number;
  original_price?: string;
  paid_amount?: number;
  currency?: string;

}

const fetchLocationData = async () => {
  try {
    // const ipResponse = await fetch('https://api.ipify.org?format=json');
    // const ipData = await ipResponse.json();
    const locationResponse = await fetch(`https://request-lookup.rahuul-ait.workers.dev`);
    const location = await locationResponse.json();
    return location?.countryFullName;

  } catch (error) {
    console.error("Failed to fetch location data:", error);
    return {}; 
  }
};


export const createStripeCard = (params: CreateStripeCardParams) => async (dispatch: AppDispatch, getState: () => RootState) => {
  try {
    const token = getAuthToken();
    dispatch(setStripeCardLoading(true));

    const response = await fetch(`${apiUrl}stripe/card`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(params),
    });

    const data = await handleApiResponse(response);

    if (data.responseData) {
      dispatch(addStripeCard(data.responseData)); // Add the new card to the store
      // showSuccessToast('Card added successfully');
    } else {
      throw new Error('Failed to add the card. Please try again.');
    }

  } catch (error: any) {
    showErrorToast(error.message || 'An unexpected error occurred');
  } finally {
    dispatch(setStripeCardLoading(false)); // Ensure loading state is reset
  }
};


export const setPrimaryStripeCard = (stripe_card_id: number) => async (dispatch: AppDispatch, getState: () => RootState) => {
  try {

    const token = getAuthToken();
    dispatch(setStripeCardLoading(true));

    const response = await fetch(`${apiUrl}stripe/set-primary-card`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,

      },
      body: JSON.stringify({ stripe_card_id }),
    });

    const data = await handleApiResponse(response);
    dispatch(setActiveCard(data.responseData)); // Set the active card
    dispatch(setStripeCardLoading(false));

  } catch (error: any) {
    showErrorToast(error.message);
    dispatch(setStripeCardLoading(false));
  }
};

// export const removeStripeCard = (stripe_card_id: any) => async (dispatch: AppDispatch, getState: () => RootState) => {
//   try {
//     const token = getAuthToken();
//     dispatch(setStripeCardLoading(true));

//     const response = await fetch(`${apiUrl}stripe/card`, {
//       method: 'DELETE',
//       headers: {
//         'Content-Type': 'application/json',
//         'Authorization': `Bearer ${token}`,

//       },
//       body: JSON.stringify({ stripe_card_id }),
//     });

//     const data = await handleApiResponse(response);
//     dispatch(deleteStripeCard(stripe_card_id)); // Remove the card from the state
//     dispatch(setStripeCardLoading(false));

//   } catch (error: any) {
//     showErrorToast(error.message);
//     dispatch(setStripeCardLoading(false));
//   }
// };

export const getStripeCards = (page: number, limit: number) => async (dispatch: AppDispatch, getState: () => RootState) => {
  try {

    const token = getAuthToken();
    dispatch(setStripeCardLoading(true));

    const response = await fetch(`${apiUrl}stripe/card?page=${page}&limit=${limit}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      }
    });

    const data = await handleApiResponse(response,false);
    dispatch(setStripeCards(data.responseData.data)); // Set the list of Stripe cards
    dispatch(setTotalStripeCard(data.responseData.total));

  } catch (error: any) {

    showErrorToast(error.message);
  } finally {
    dispatch(setStripeCardLoading(false));
  }
};

export const getTransactions = (page: number, limit: number) => async (dispatch: AppDispatch) => {

  try {

    const token = getAuthToken();
    dispatch(setTransactionsLoading(true));
    const response = await fetch(`${apiUrl}stripe/transactions?page=${page}&limit=${limit}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      }
    });

    const data = await handleApiResponse(response,false);
    dispatch(setTransactions(data.responseData.data)); 
    dispatch(setTotalTransactions(data.responseData.total));

  } catch (error: any) {

    showErrorToast(error.message);
  } finally {
    dispatch(setTransactionsLoading(false));
  }
};

export const makePaymentIntent = (params: makePaymentIntentParams) => async (dispatch: AppDispatch, getState: () => RootState) => {
  try {
    const token = getAuthToken();
    dispatch(setStripeCardLoading(true));

    const locationData = await fetchLocationData();
    const country = locationData[0]?.country || null;

    const updatedParams = {
      ...params,
      location: country,
    };

    let endpoint = `${apiUrl}stripe/payment_with_card`;
    let method = 'POST';

    // if (params.payment_intent_id) {
    //   endpoint = `${apiUrl}stripe/confirm_payment_intent`;
    //   method = 'PUT';
    // }

    const response = await fetch(endpoint, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(updatedParams),
    });

    const data = await handleApiResponse(response,false);
    if (data?.success) {
      if (data?.responseData?.newCard) {
        dispatch(addStripeCard(data.responseData.newCard)); // Add the new card to the store
      }
      return data;
    }
  } catch (error: any) {
    showErrorToast(error.message);
  } finally {
    dispatch(setStripeCardLoading(false));
  }
};

export const payWithStripeCard = (params: payWithStripeParams) => async (dispatch: AppDispatch, getState: () => RootState) => {

  try {

    const token = getAuthToken();
    dispatch(setStripeCardLoading(true));

     const locationData = await fetchLocationData();
     const country = locationData[0]?.country || null;
     const country_code = locationData[0]?.abbreviation || null;
    
    // Include location data in the params
    const updatedParams = {
      ...params,
      location: country , // Ensure location is added or fallback to default if needed
    };

    const response = await fetch(`${apiUrl}stripe/pay-with-cardId`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,

      },
      body: JSON.stringify(updatedParams),
    });

    const data = await handleApiResponse(response,false);
    if (data?.success) {
      return data;
    }

    dispatch(setStripeCardLoading(false));

  } catch (error: any) {
    showErrorToast(error.message);
    dispatch(setStripeCardLoading(false));
  }
};

// Connects a user's account to Stripe
export const connectAccount = () => async (dispatch: AppDispatch) => {
  try {

    const token = getAuthToken();

    const successUrl = `${appUrl}/influencer/profile`;
    const refreshUrl = `${appUrl}/login`;
    
    // Send the request to connect the account
    const response = await fetch(`${apiUrl}stripe/connect-account`, {
      method: 'POST', 
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        success_url: successUrl,
        refresh_url: refreshUrl,
      }), 
    });

    const data = await handleApiResponse(response,false);

    // Return data if successful
    if (data?.success) {
      return data.responseData;
    } else {
      throw new Error('Failed to connect account');
    }
  } catch (error: any) {
    // Handle errors and show error toast
    showErrorToast(error.message);
  } finally {
  }
};

export const getAccountStatus = () => async (dispatch: AppDispatch) => {
  try {

    const token = getAuthToken();
    // Send the request to connect the account
    const response = await fetch(`${apiUrl}stripe/connect-status`, {
      method: 'GET', 
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await handleApiResponse(response,false);
    
    if (data?.success) {
      return data.responseData.status;
    } 
  } catch (error: any) {
    // Handle errors and show error toast
    showErrorToast(error.message);
  } finally {
  }
};

export const saveConfirmedPayment = (paymentIntentId: string) => async (dispatch: AppDispatch) => {
  try {
    const token = getAuthToken(); // Retrieve the user's authentication token
    dispatch(setStripeCardLoading(true)); // Set loading state

    // Make the API call to save the confirmed payment
    const response = await fetch(`${apiUrl}stripe/confirmed`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`, // Include the user's token for authentication
      },
      body: JSON.stringify({ payment_intent_id: paymentIntentId }),
    });

    const data = await handleApiResponse(response);

    if (data?.success) {
      return data.responseData; // Return the saved payment data
    } else {
      throw new Error(data?.message || 'Failed to save the payment.');
    }
  } catch (error: any) {
    showErrorToast(error.message || 'An error occurred while saving the payment.');
    throw error; // Re-throw the error for further handling if needed
  } finally {
    dispatch(setStripeCardLoading(false)); // Reset loading state
  }
};

export const updatePaymentStatus = (paymentIntentId: string, status: string) => async (dispatch: AppDispatch) => {
  try {
    const token = getAuthToken();
    const response = await fetch(`${apiUrl}stripe/failed`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ id: paymentIntentId, status }),
    });

    const data = await handleApiResponse(response,false);

    if (data?.success) {
      return ;
    }
  } catch (error: any) {
    console.error('Error updating payment status:', error.message);
    showErrorToast(error.message || 'An error occurred while updating the payment status.');
    throw error;
  }
};




