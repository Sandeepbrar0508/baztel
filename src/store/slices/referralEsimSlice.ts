import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ReferralEsimState {
  data: any[]; // You should replace `any[]` with a proper type for eSIMs.
  loading: boolean;
  error: string | null;
  total: number;
}

const initialState: ReferralEsimState = {
  data: [],
  loading: false,
  error: null,
  total: 0,
};

const referralEsimSlice = createSlice({
  name: 'referralEsims',
  initialState,
  reducers: {
    // Set all referral eSIMs
    setReferralEsimList: (state, action: PayloadAction<any[]>) => { 
      state.data = action.payload;
    },
    // Set loading state
    setReferralEsimLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    // Set error state
    setReferralEsimError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    // Set the total number of referral eSIMs
    setReferralEsimTotal: (state, action: PayloadAction<number>) => {
      state.total = action.payload;
    }
  },
});

export const {
  setReferralEsimList,
  setReferralEsimLoading,
  setReferralEsimError,
  setReferralEsimTotal
} = referralEsimSlice.actions;

export default referralEsimSlice.reducer;
