import { handleApiResponse } from '../../utils/apiHandler';
import { setLoading} from '../slices/packageSlice';
import { setUserReferralCode, setUserReferralQr } from '../slices/authSlice';
import { setReferralEsimLoading, setReferralEsimList,setReferralEsimTotal } from '@/store/slices/referralEsimSlice';
import { setReferralSaleLoading, setReferralSaleList,setReferralSaleTotal } from '@/store/slices/referralSaleSlice';
import { setReferralPaymentLoading, setReferralPaymentList,setReferralPaymentTotal } from '@/store/slices/referralPaymentSlice';
import { setRevenue, setRevenueLoading, setRevenueError, setRevenueStats, setStatsLoading } from '@/store/slices/revenueSlice';
import { setReferralRegistrationLoading, setReferralRegistrationList,setReferralRegistrationTotal } from '@/store/slices/referralRegistrationSlice';
import { showErrorToast } from '../../utils/toast';
import { AppDispatch, RootState } from '../store'; 
import { getAuthToken } from '@/utils/auth';

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// Helper function to fetch location data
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


interface ListingParams {
  page?: number; 
  limit?: number;
  search?: string;
  startDate ?: string;
  endDate?: string;
}

interface ExportListingParams {
  type?: string;
  page?: number; 
  limit?: number;
  search?: string;
  startDate ?: string;
  endDate?: string;
}




// Helper to toggle loading state
const toggleLoading = (dispatch: AppDispatch, isLoading: boolean) => {
  dispatch(setLoading(isLoading));
};


export const getReferralEsims = (params: ListingParams) => async (dispatch: AppDispatch, getState: () => RootState) => {
  try {

    const token = getAuthToken();
    dispatch(setReferralEsimLoading(true));

    const response = await fetch(`${apiUrl}influencer/referralDataList?type=esim&search=${params.search}&page=${params.page}&limit=${params.limit}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      }
    });

    const data = await handleApiResponse(response,false);
    dispatch(setReferralEsimList(data.responseData.data)); 
    dispatch(setReferralEsimTotal(data.responseData?.pagination?.total_items));
  } catch (error: any) {

    showErrorToast(error.message);
  } finally {
    dispatch(setReferralEsimLoading(false));
  }
};

export const getReferralSales = (params: ListingParams) => async (dispatch: AppDispatch, getState: () => RootState) => {
  try {

    const token = getAuthToken();
    dispatch(setReferralSaleLoading(true));

    const response = await fetch(`${apiUrl}influencer/referralDataList?type=sales&search=${params.search}&page=${params.page}&limit=${params.limit}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      }
    });

    const data = await handleApiResponse(response,false);
    dispatch(setReferralSaleList(data.responseData.data)); 
    dispatch(setReferralSaleTotal(data.responseData?.pagination?.total_items));
  } catch (error: any) {

    showErrorToast(error.message);
  } finally {
    dispatch(setReferralSaleLoading(false));
  }
};

export const getReferralPayments = (params: ListingParams) => async (dispatch: AppDispatch, getState: () => RootState) => {
  try {

    const token = getAuthToken();
    dispatch(setReferralPaymentLoading(true));

    const response = await fetch(`${apiUrl}influencer/referralDataList?type=payment&search=${params.search}&page=${params.page}
      &limit=${params.limit}&startDate=${params.startDate}&endDate=${params.endDate}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      }
    });

    const data = await handleApiResponse(response,false);
    dispatch(setReferralPaymentList(data.responseData.data)); 
    dispatch(setReferralPaymentTotal(data.responseData?.pagination?.total_items));
  } catch (error: any) {

    showErrorToast(error.message);
  } finally {
    dispatch(setReferralPaymentLoading(false));
  }
};

export const getReferralRegistrations = (params: ListingParams) => async (dispatch: AppDispatch, getState: () => RootState) => {
  try {

    const token = getAuthToken();
    dispatch(setReferralRegistrationLoading(true));

    const response = await fetch(`${apiUrl}influencer/referralDataList?type=register&search=${params.search}
      &page=${params.page}&limit=${params.limit}&startDate=${params.startDate}&endDate=${params.endDate}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      }
    });

    const data = await handleApiResponse(response,false);
    dispatch(setReferralRegistrationList(data.responseData.data)); 
    dispatch(setReferralRegistrationTotal(data.responseData?.pagination?.total_items));
  } catch (error: any) {

    showErrorToast(error.message);
  } finally {
    dispatch(setReferralRegistrationLoading(false));
  }
};

export const updateReferral = (referralCode: string) => async (dispatch: AppDispatch) => {
  try {

    const token = getAuthToken();

    const response = await fetch(`${apiUrl}influencer/update-referral`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
       body: JSON.stringify({ 'referred_code':referralCode }),
    });

    const { responseData, message, success } = await handleApiResponse(response);
    if (success) {
      dispatch(setUserReferralCode(referralCode));
      dispatch(setUserReferralQr(responseData.referral_code_qr));
      return { success: true, responseData }; 

    } else {
      showErrorToast(message || "Referral Code updation failed"); 
      return { success: false }; 
    }

  }catch (error: any) {
    showErrorToast(error.message);
    throw error;
  } finally {
    toggleLoading(dispatch, false);
  }
};

export const getReferralCommission = () => async (dispatch: AppDispatch) => {
  try {

    const token = getAuthToken();
    // dispatch(setReferralEsimLoading(true));

    const response = await fetch(`${apiUrl}influencer/referral-commission`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      }
    });

    const data = await handleApiResponse(response,false);
    if(data){
      return data.responseData; 
    }
    
  } catch (error: any) {

    showErrorToast(error.message);
  } finally {
    // dispatch(setReferralEsimLoading(false));
  }
};

export const getReferralStatistics = () => async (dispatch: AppDispatch) => {
  try {

    const token = getAuthToken();

    const response = await fetch(`${apiUrl}influencer/statistics`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      }
    });

    const data = await handleApiResponse(response,false);
    dispatch(setRevenueStats(data.responseData)); 
  } catch (error: any) {

    showErrorToast(error.message);
  } finally {
    dispatch(setStatsLoading(false));
  }
};

export const fetchRevenue = (timeframe?: string) => async (dispatch: AppDispatch) => {
  try {

    const token = getAuthToken();
    dispatch(setRevenueLoading(true));

    const response = await fetch(`${apiUrl}influencer/revenue/statistics?timeframe=${timeframe}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      }
    });

    const data = await handleApiResponse(response,false);
    dispatch(setRevenue(data.responseData.data)); 

  } catch (error: any) {

    showErrorToast(error.message);
  } finally {
    dispatch(setRevenueLoading(false));
  }
};



export const exportReferralData = (params: ExportListingParams) => async (dispatch: AppDispatch, getState: () => RootState) => {
  try {

    const token = getAuthToken();
    dispatch(setReferralEsimLoading(true));

    const response = await fetch(`${apiUrl}influencer/referralDataList?type=${params.type}&search=${params.search}&page=${params.page}&limit=${params.limit}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      }
    });

    const data = await handleApiResponse(response,false);

    return data.responseData.data;
    // dispatch(setReferralEsimList(data.responseData.data)); 
    // dispatch(setReferralEsimTotal(data.responseData?.pagination?.total_items));
  } catch (error: any) {

    showErrorToast(error.message);
  } finally {
    dispatch(setReferralEsimLoading(false));
  }
};



