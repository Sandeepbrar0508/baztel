import { Provider } from 'react-redux';
import { handleApiResponse } from '../../utils/apiHandler';
import { setUser, setLoading, setToken, setHaveEsim, setEsimStatus, updateUserProfile, setUserReferralQr } from '../slices/authSlice';
import { showErrorToast } from '../../utils/toast';
import { AppDispatch, RootState } from '../store'; // Adjust the import paths as necessary
import { getAuthToken } from '@/utils/auth';

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

const getToken = (getState: () => RootState): string | null => {
  const { auth } = getState();
  return auth.token;
};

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

interface SignupData {
  name?: string;
  first_name: string;
  last_name: string;
  email: string;
  password?: string;
  phone_number?: number;
  company_name?: string;
  additional_info?: string;
  user_type?: string;
  address?: string;
}

export const LOGOUT = 'LOGOUT';

export const logout = () => {
  return {
    type: LOGOUT,
  };
};

export const initializeAuth = () => (dispatch: AppDispatch) => {
  dispatch(setLoading(true));

  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  const haveEsim = localStorage.getItem('haveEsim');
  const esimStatus = localStorage.getItem('esimStatus');
  const data = esimStatus ? esimStatus : null;

  if (token) {
    dispatch(setToken(token));
  }

  dispatch(setHaveEsim(haveEsim === 'true'));
  if (data) {
    dispatch(setEsimStatus(JSON.parse(data)));
  }

  if (user) {
    dispatch(setUser(JSON.parse(user)));
  }

  dispatch(setLoading(false));
};

export const signup = (userData: SignupData) => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));

    const locationData = await fetchLocationData();
    const country = locationData[0]?.country || null;
    const country_code = locationData[0]?.abbreviation || null;

    const updatedUserData = { ...userData, country, country_code};

    const response = await fetch(`${apiUrl}register-user`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedUserData),
    });

    const { responseData, message } = await handleApiResponse(response);
    dispatch(setUser(responseData.user));
    dispatch(setToken(responseData.token));

    return { responseData };
  } catch (error: any) {
    showErrorToast(error.message);
  } finally {
    dispatch(setLoading(false));
  }
};

interface LoginCredentials {
  email: string;
  password: string;
}

export const login = (credentials: LoginCredentials) => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));

    const response = await fetch(`${apiUrl}login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    const data = await handleApiResponse(response);
    dispatch(setUser(data?.responseData.user));
    dispatch(setToken(data?.responseData.token));
    dispatch(setHaveEsim(data?.responseData.haveEsim));
    dispatch(setEsimStatus(data?.responseData.esimStatus));
    dispatch(setUserReferralQr(data?.responseData.referralQr));
    return data?.responseData;
  } catch (error: any) {
    showErrorToast(error.message);
  } finally {
    dispatch(setLoading(false));
  }
};

// actions/authActions.ts
export const verifyCaptcha = (recaptchaToken: string) => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));

    const response = await fetch(`${apiUrl}verify/captcha`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ recaptchaToken }), // 👈 backend expects this key
    });

    const { success } = await handleApiResponse(response, false);
    return success;
  } catch (error: any) {
    showErrorToast(error.message);
    return false;
  } finally {
    dispatch(setLoading(false));
  }
};



interface OtpCredentials {
  otp: string;
}

export const verifyOtp = (credentials: OtpCredentials) => async (dispatch: AppDispatch, getState: () => RootState) => {
  try {
    const token = getAuthToken();

    dispatch(setLoading(true));
    const response = await fetch(`${apiUrl}verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(credentials),
    });

    const { responseData, message, success } = await handleApiResponse(response);
    dispatch(setUser(responseData));
    return { responseData };
  } catch (error: any) {
    showErrorToast(error.message);
  } finally {
    dispatch(setLoading(false));
  }
};


export const verifyOtpForgot = (body: any) => async (dispatch: AppDispatch) => {
  try {
    // dispatch(setLoading(true)); // Set loading to true
    const response = await fetch(`${apiUrl}forgot-password-verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const { responseData, message, success } = await handleApiResponse(response);
   
    return { responseData };

  } catch (error: any) {
    showErrorToast(error.message); // Show error toast
  } finally {
    // dispatch(setLoading(false)); // Set loading to false
  }
};

export const resendOtp = () => async (dispatch: AppDispatch, getState: () => RootState) => {
  try {
    dispatch(setLoading(true)); // Set loading to true
    const token = getAuthToken();

    const response = await fetch(`${apiUrl}resend-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify([]),
    });

    const { responseData, message, success } = await handleApiResponse(response);
    return { responseData };

  } catch (error: any) {
    showErrorToast(error.message); // Show error toast
  } finally {
    dispatch(setLoading(false)); // Set loading to false
  }
};

interface forgotpasswordbody {
email:string;
}

export const forgotPassword = (body: forgotpasswordbody) => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true)); // Set loading to true
    const response = await fetch(`${apiUrl}forgot-password`,{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const { responseData, message, success } = await handleApiResponse(response);
    dispatch(setUser(responseData)); // Set user data
    return { responseData };
  } catch (error: any) {
    showErrorToast(error.message); // Show error toast
  } finally {
    dispatch(setLoading(false)); // Set loading to false
  }
};

export const changePassword = (body:any) => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true)); // Set loading to true
    const token = body.token;
    const response = await fetch(`${apiUrl}forgot-password-change`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    const { responseData, message, success } = await handleApiResponse(response);
    return { responseData };

  } catch (error: any) {
    showErrorToast(error.message); // Show error toast
  } finally {
    dispatch(setLoading(false)); // Set loading to false
  }
};


export const resendOtpForgot = (body:any) => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true)); // Set loading to true

    const response = await fetch(`${apiUrl}resend-otp-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const { responseData, message, success } = await handleApiResponse(response);
    return { responseData };

  } catch (error: any) {
    showErrorToast(error.message); // Show error toast
  } finally {
    dispatch(setLoading(false)); // Set loading to false
  }
};

export const updatePassword = (body:any) => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true)); // Set loading to true
    const token = getAuthToken();
    const response = await fetch(`${apiUrl}update-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    const { responseData, message, success } = await handleApiResponse(response);
    if (success) {
      return { success: true, responseData }; // Return success status
    } else {
      showErrorToast(message || "Password update failed"); // Show error message
      return { success: false }; // Return failure status
    }


  } catch (error: any) {
    showErrorToast(error.message); // Show error toast
    return { success: false }; 
  } finally {
    dispatch(setLoading(false)); // Set loading to false
  }
};

export const updateProfile = (body:any) => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true)); // Set loading to true
    const token = getAuthToken();
    const response = await fetch(`${apiUrl}update-profile`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    const { responseData, message, success } = await handleApiResponse(response);
    if (success) {
      dispatch(updateUserProfile(responseData.user));
      return { success: true, responseData }; // Return success status

    } else {
      showErrorToast(message || "Profile update failed"); // Show error message
      return { success: false }; // Return failure status
    }

  } catch (error: any) {
    showErrorToast(error.message); // Show error toast
    return { success: false }; 
  } finally {
    dispatch(setLoading(false)); // Set loading to false
  }
};


export const verifyEmail = (body:any) => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true)); 

    const response = await fetch(`${apiUrl}verify-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const { responseData, message, success } = await handleApiResponse(response);
    return { responseData };

  } catch (error: any) {
    showErrorToast(error.message); // Show error toast
  } finally {
    dispatch(setLoading(false)); // Set loading to false
  }
};

export const sendVerificationCode = (body: any) => async (dispatch: AppDispatch,getState: () => RootState) => {
  try {
    dispatch(setLoading(true)); 

    const response = await fetch(`${apiUrl}email-verification-code`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const { responseData, message, success } = await handleApiResponse(response);
    
    return { responseData, message, success }; 

  } catch (error: any) {
    showErrorToast(error.message); 
    return { success: false, message: error.message }; 
  }  finally {
    dispatch(setLoading(false)); // Set loading to false
  }
};

export const verifyEmailCode = (body: any) => async (dispatch: AppDispatch,getState: () => RootState) => {
  try {
    dispatch(setLoading(true)); 

    const response = await fetch(`${apiUrl}billing-email-verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const { responseData, message, success } = await handleApiResponse(response);
    
    dispatch(setUser(responseData.user));
    dispatch(setToken(responseData.token));
    dispatch(setHaveEsim(responseData.haveEsim));
    dispatch(setEsimStatus(responseData.esimStatus));
    return { message, success }; 

  } catch (error: any) {
    showErrorToast(error.message); 
    return { success: false, message: error.message }; 
  } finally {
    dispatch(setLoading(false)); 
  }
};

export const applyPromoCode = (body: any) => {
  return async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true)); // Dispatch loading state

      const token = getAuthToken(); // Get the auth token from localStorage, Redux, or other methods
      const response = await fetch(`${apiUrl}apply-promo-code`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      const data = await handleApiResponse(response, false); // Handle API response

      if (data?.responseData) {
        // If response is successful, return data (optional for future use)
        return data.responseData;
      } else {
        showErrorToast('Invalid promo code or server error');
      }
    } catch (error: any) {
      showErrorToast(error.message || 'Something went wrong');
    } finally {
      dispatch(setLoading(false)); // Dispatch loading state to false once the operation completes
    }
  };
};

export const checkUserStatus = () => async (dispatch: AppDispatch, getState: () => RootState) => {
  try {
    const token = getAuthToken();
    const response = await fetch(`${apiUrl}status`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await handleApiResponse(response,false);

    if (data?.responseData.is_active === false) {
      localStorage.removeItem('token'); // Remove token from local storage
      dispatch(logout());
      showErrorToast('Unauthorized: Please log in to access this resource.');
    }
  } catch (error: any) {
    console.error('Failed to check user status:', error);
  }
};







