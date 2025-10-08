import { handleApiResponse } from '../../utils/apiHandler';
import { setPackage, setLoading, setTopUpPackages, setCountry, setSelectedPackage, setPackageType } from '../slices/packageSlice';
import { setHaveEsim, setEsimStatus } from '../slices/authSlice';
import { setActiveEsim, setActiveEsimLoading } from '../slices/activeEsimSlice';
import { setReferralEsimLoading, setReferralEsimList,setReferralEsimTotal } from '@/store/slices/referralEsimSlice';
import { showErrorToast } from '../../utils/toast';
import { AppDispatch, RootState } from '../store'; // Adjust the import path as necessary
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

// Helper to toggle loading state
const toggleLoading = (dispatch: AppDispatch, isLoading: boolean) => {
  dispatch(setLoading(isLoading));
};

interface TopUpParams {
  search: any;
  limit: number;
  is_popular: any;
}

// Fetches a list of packages based on location and parameters
export const getPackages = (params?: any) => async (dispatch: AppDispatch) => {
  try {
    dispatch(setPackage([]));
    dispatch(setCountry(null));
    toggleLoading(dispatch, true);
    dispatch(setPackageType(''));

    const locationData = await fetchLocationData();
    const country = locationData[0]?.country || null;
    const country_code = locationData[0]?.abbreviation || null;


    const response = await fetch(`${apiUrl}package-list?locationCode=${params.countryCode}&is_country_search=${params.is_country_search}&country=${params.country}&location=${country}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    const data = await handleApiResponse(response);
    dispatch(setPackage(data?.responseData?.plans));
    dispatch(setCountry(data?.responseData?.country));
    dispatch(setPackageType('new-sim'));

    localStorage.setItem('packageType', 'new-sim');
  } catch (error: any) {
    showErrorToast(error.message);
  } finally {
    toggleLoading(dispatch, false);
  }
};

// Fetches details for a specific package
export const getPackageDetail = (plan_id: number) => async (dispatch: AppDispatch, getState: () => RootState) => {
  try {
    toggleLoading(dispatch, true);
    dispatch(setSelectedPackage([]));

    const locationData = await fetchLocationData();

    const country = locationData[0]?.country || null;
    const country_code = locationData[0]?.abbreviation || null;

    const response = await fetch(`${apiUrl}package-detail/${plan_id}?location=${country}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    const data = await handleApiResponse(response);
    if (data?.responseData?.plan) {
      dispatch(setSelectedPackage(data.responseData.plan));
    } else {
      throw new Error("No package Receieved");
    }
  } catch (error: any) {
    showErrorToast(error.message);
  } finally {
    toggleLoading(dispatch, false);
  }
};

// Activates top-up with user authentication
export const activateTopUp = () => async (dispatch: AppDispatch) => {
  try {
    const token = getAuthToken();
    toggleLoading(dispatch, true);

    const response = await fetch(`${apiUrl}topup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({}),
    });

    const data = await handleApiResponse(response);
    return data.responseData;
  } catch (error: any) {
    showErrorToast(error.message);
    throw error;
  } finally {
    toggleLoading(dispatch, false);
  }
};

// Orders a new SIM with user authentication
export const orderSim = () => async (dispatch: AppDispatch) => {
  try {
    const token = getAuthToken();
    toggleLoading(dispatch, true);
    const response = await fetch(`${apiUrl}order-profile`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({}),
    });

    const data = await handleApiResponse(response);
    if (data.message === "Success" && data.responseData) {
      return data.responseData;
    } else {
      throw new Error(data.message || 'Unknown error occurred');
    }
    // const esimStatus = data?.responseData;
    // return data.responseData;
  } catch (error: any) {
    showErrorToast(error.message);
    throw error;
  } finally {
    toggleLoading(dispatch, false);
  }
};

// Retrieves SIM information based on the order number
export const orderedSimInfo = (order_no: number) => async (dispatch: AppDispatch) => {
  try {
    const token = getAuthToken();
    toggleLoading(dispatch, true);

    const response = await fetch(`${apiUrl}order-detail/${order_no}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await handleApiResponse(response);
    
    const esimStatus = data.responseData?.esimStatus;

    const status = esimStatus === 'GOT_RESOURCE' || esimStatus === 'IN_USE' ||  esimStatus === 'USED_UP';
    dispatch(setHaveEsim(status));
    dispatch(setEsimStatus(esimStatus));
    return data.responseData;
    
  } catch (error: any) {
    showErrorToast(error.message);
    throw error;
  } finally {
    toggleLoading(dispatch, false);
  }
};

// Fetches top-up packages based on search parameters
export const getTopUpPackages = (params: TopUpParams) => async (dispatch: AppDispatch) => {
  try {
    toggleLoading(dispatch, true);
    dispatch(setTopUpPackages([]));
    dispatch(setPackageType(''));

    const token = getAuthToken();
    const response = await fetch(`${apiUrl}user/esim-top-ups?search=${params.search}&limit=${params.limit}&is_popular=${params.is_popular ? 1 : 0}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await handleApiResponse(response,false);
    dispatch(setTopUpPackages(data?.responseData?.topUps));
    dispatch(setPackageType('top-up'));
  } catch (error: any) {
    showErrorToast(error.message);
  } finally {
    toggleLoading(dispatch, false);
  }
};

// Retrieves a list of top-ups for a given plan ID
export const getTopUpsList = (plan_id: number, page: number, limit: number) => async (dispatch: AppDispatch) => {
  try {
    toggleLoading(dispatch, true);
    dispatch(setTopUpPackages([]));

    const token = getAuthToken();
    const response = await fetch(`${apiUrl}top-up-list?plan_id=${plan_id}&page=${page}&limit=${limit}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await handleApiResponse(response);
    dispatch(setTopUpPackages(data?.responseData?.topUps));
  } catch (error: any) {
    showErrorToast(error.message);
  } finally {
    toggleLoading(dispatch, false);
  }
};

// Fetches eSIM details for the user
export const getEsimDetails = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setActiveEsimLoading(true));

    const token = getAuthToken();
    const locationData = await fetchLocationData();
    const country = locationData[0]?.country || null;
    const country_code = locationData[0]?.abbreviation || null;
    
    const response = await fetch(`${apiUrl}user/esim-detail?location=${country}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await handleApiResponse(response,false);
    if (data?.responseData) {
        const { activationStatus } = data?.responseData;
        const isEsimActive = !['DELETED', 'REVOKED', 'EXPIRED'].includes(activationStatus);
        const esimStatus = isEsimActive ? data?.responseData?.esimStatus : null;
        dispatch(setHaveEsim(isEsimActive));
        dispatch(setEsimStatus(esimStatus));
        dispatch(setActiveEsim(data.responseData));
      
    } else {
      dispatch(setActiveEsim([])); 
      dispatch(setHaveEsim(false));
      dispatch(setEsimStatus(null));
    }
  } catch (error: any) {
    showErrorToast(error.message);
    dispatch(setActiveEsim([])); 
  } finally {
    dispatch(setActiveEsimLoading(false));
  }
};


