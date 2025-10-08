// src/store/slices/faqSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FaqState {
  faqs: any[]; // Replace `any[]` with the specific type for your FAQs if known
  loading: boolean;
  pagination?: any; // Optional, if you want to track pagination pages
}

const initialState: FaqState = {
  faqs: [],
  loading: false,
  pagination: {}
};

const faqSlice = createSlice({
  name: 'faq',
  initialState,
  reducers: {
    setFaq: (state, action: PayloadAction<any[]>) => { // Replace `any[]` with the specific type for your FAQs
      state.faqs = action.payload;
    },
    setFaqPagination: (state, action: PayloadAction<any[]>) => { // Replace `any[]` with the specific type for your FAQs
      state.pagination = action.payload;
    },
    clearFaq: (state) => {
      state.faqs = [];
    },
    setFaqLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    clearFaqLoading: (state) => {
      state.loading = false;
    },
  },
});

export const { clearFaq, setFaq, setFaqLoading, clearFaqLoading ,setFaqPagination} = faqSlice.actions;
export default faqSlice.reducer;
