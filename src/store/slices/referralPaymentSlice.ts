import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ReferralPaymentState {
  data: any[]; // You should replace `any[]` with a proper type for eSIMs.
  loading: boolean;
  error: string | null;
  total: number;
}

const initialState: ReferralPaymentState = {
  data: [],
  loading: false,
  error: null,
  total: 0,
};

const referralPaymentSlice = createSlice({
  name: 'referralPayments',
  initialState,
  reducers: {
    // Set all referral eSIMs
    setReferralPaymentList: (state, action: PayloadAction<any[]>) => { 
      state.data = action.payload;
    },
    // Set loading state
    setReferralPaymentLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    // Set error state
    setReferralPaymentError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    // Set the total number of referral eSIMs
    setReferralPaymentTotal: (state, action: PayloadAction<number>) => {
      state.total = action.payload;
    }
  },
});

export const {
  setReferralPaymentList,
  setReferralPaymentLoading,
  setReferralPaymentError,
  setReferralPaymentTotal
} = referralPaymentSlice.actions;

export default referralPaymentSlice.reducer;
