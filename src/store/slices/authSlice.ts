// src/store/slices/authSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { LOGOUT } from '../actions/authActions'

interface User {
  id: string;
  name: string;
  first_name: string;
  last_name: string;
  email: string;
  email_verified_at: string;
  country_code?: string;
  address?: string;
  user_type?: string;
  referral_code?: string;
  referral_code_qr?: string;
  company_name?: string;
  phone_number?: string;
  additional_info?: string;
  state_id?: string;
  // Add more fields as necessary
}

interface AuthState {
  user: User | null;
  token: string | null;
  haveEsim:boolean;
  esimStatus:string | null;
  loading: boolean;
}

const initialState: AuthState = {
  user: null,
  token: null,
  haveEsim:false,
  esimStatus: null,
  loading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.loading = false;
      if (action.payload) {
        localStorage.setItem('user', JSON.stringify(action.payload)); // Store user in localStorage
      } else {
        localStorage.removeItem('user');
      }
    },
    setToken: (state, action: PayloadAction<string | null>) => {
      state.token = action.payload;
      if (action.payload) {
        localStorage.setItem('token', action.payload); // Store token in localStorage
      } else {
        localStorage.removeItem('token');
      }
    },
    // logout: (state) => {
    //   state.user = null;
    //   state.token = null;
    //   state.loading = false;
    //   localStorage.removeItem('user');
    //   localStorage.removeItem('token');
    //   localStorage.removeItem('haveEsim');
    //   localStorage.removeItem('packageType');

    // },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    updateUserProfile: (state, action: PayloadAction<User>) => {
      state.user = { ...state.user, ...action.payload }; // Merge new user data with existing user state
      localStorage.setItem('user', JSON.stringify(state.user)); // Update localStorage with new user data
    },
    setHaveEsim: (state, action: PayloadAction<boolean>) => {
      state.haveEsim = action.payload;
      if (action.payload) {
        localStorage.setItem('haveEsim', JSON.stringify(action.payload)); // Store boolean as string
      } else {
        localStorage.removeItem('haveEsim');
      }
    },

    setEsimStatus: (state, action: PayloadAction<string | null>) => {
      state.esimStatus = action.payload;
      if (action.payload) {
        localStorage.setItem('esimStatus', JSON.stringify(action.payload)); 
      } else {
        localStorage.removeItem('esimStatus');
      }
    },
    setUserReferralCode(state, action: PayloadAction<string>) {
      if (state.user) {
        state.user.referral_code = action.payload;
        const updatedUser = { ...state.user, referral_code: action.payload };
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
    },
    setUserReferralQr(state, action: PayloadAction<string>) {
      if (state.user) {
        state.user.referral_code_qr = action.payload;
        const updatedUser = { ...state.user, referral_code_qr: action.payload };
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
    },
    

  },
  extraReducers: (builder) => {
    builder.addCase(LOGOUT, (state) => {
      state.user = null;
      state.token = null;
      state.haveEsim = false; // Reset haveEsim state
      state.esimStatus = null; // Reset haveEsim state
      state.loading = false;
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      localStorage.removeItem('haveEsim');
      localStorage.removeItem('esimStatus');
      localStorage.removeItem('packageType');
    });
  },
  
});

export const { setUser, setLoading, setToken, updateUserProfile,setUserReferralCode,setUserReferralQr,setHaveEsim , setEsimStatus} = authSlice.actions;
export default authSlice.reducer;
