import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ReferralRegistrationState {
  data: any[]; // You should replace `any[]` with a proper type for eSIMs.
  loading: boolean;
  error: string | null;
  total: number;
}

const initialState: ReferralRegistrationState = {
  data: [],
  loading: false,
  error: null,
  total: 0,
};

const referralRegistrationSlice = createSlice({
  name: 'referralRegistrations',
  initialState,
  reducers: {
    // Set all referral eSIMs
    setReferralRegistrationList: (state, action: PayloadAction<any[]>) => { 
      state.data = action.payload;
    },
    // Set loading state
    setReferralRegistrationLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    // Set error state
    setReferralRegistrationError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    // Set the total number of referral eSIMs
    setReferralRegistrationTotal: (state, action: PayloadAction<number>) => {
      state.total = action.payload;
    }
  },
});

export const {
  setReferralRegistrationList,
  setReferralRegistrationLoading,
  setReferralRegistrationError,
  setReferralRegistrationTotal
} = referralRegistrationSlice.actions;

export default referralRegistrationSlice.reducer;
