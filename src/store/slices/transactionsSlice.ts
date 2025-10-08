import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TransactionState {
  transactions: any[];  
  loading: boolean;
  error: string | null;
  total: number; 
}

const initialState: TransactionState = {
    transactions: [],
    loading: false,
    error: null,
    total: 0,
};


const transactionSlice = createSlice({
  name: 'transaction',
  initialState,
  reducers: {
    // Set all Transactions
    setTransactions: (state, action: PayloadAction<any[]>) => {
      state.transactions = action.payload;
      state.error = null; 
    },
    // Set loading state
    setTransactionsLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    // Set error state
    setTransactionsError: (state, action: PayloadAction<string>) => {
      state.error = action.payload; 
    },
    // Set total transactions count
    setTotalTransactions: (state, action: PayloadAction<number>) => {
      state.total = action.payload; 
    },
  },
});

export const {
    setTransactions,
    setTransactionsLoading,
    setTransactionsError,
    setTotalTransactions,
} = transactionSlice.actions;

export default transactionSlice.reducer;
