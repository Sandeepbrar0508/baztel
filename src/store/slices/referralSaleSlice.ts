import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ReferralSaleState {
  data: any[]; // You should replace `any[]` with a proper type for Sales.
  loading: boolean;
  error: string | null;
  total: number;
}

const initialState: ReferralSaleState = {
  data: [],
  loading: false,
  error: null,
  total: 0,
};

const referralSaleSlice = createSlice({
  name: 'referralSales',
  initialState,
  reducers: {
    // Set all referral Sales
    setReferralSaleList: (state, action: PayloadAction<any[]>) => { 
      state.data = action.payload;
    },
    // Set loading state
    setReferralSaleLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    // Set error state
    setReferralSaleError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    // Set the total number of referral Sales
    setReferralSaleTotal: (state, action: PayloadAction<number>) => {
      state.total = action.payload;
    }
  },
});

export const {
  setReferralSaleList,
  setReferralSaleLoading,
  setReferralSaleError,
  setReferralSaleTotal
} = referralSaleSlice.actions;

export default referralSaleSlice.reducer;
