import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface StripeCardState {
  stripeCards: any[];  // Replace `any[]` with the specific type for your Stripe cards
  activeCard: any | null;  // The active (primary) card
  loading: boolean;
  error: string | null;
  total: number; 
}


const initialState: StripeCardState = {
  stripeCards: [],
  activeCard: null,
  loading: false,
  error: null,
  total: 0,
};

const stripeCardSlice = createSlice({
  name: 'stripeCard',
  initialState,
  reducers: {
    // Set all Stripe cards
    setStripeCards: (state, action: PayloadAction<any[]>) => { // Replace `any[]` with your Stripe card type
      state.stripeCards = action.payload;
    },
    // Set active Stripe card
    setActiveCard: (state, action: PayloadAction<any>) => { // Replace `any` with your Stripe card type
      state.activeCard = action.payload;
    },
    // Add a new Stripe card
    addStripeCard: (state, action: PayloadAction<any>) => {  // Replace `any` with your Stripe card type
      state.stripeCards.push(action.payload);
    },
    // Delete a Stripe card
    deleteStripeCard: (state, action: PayloadAction<number>) => {
      state.stripeCards = state.stripeCards.filter(card => card.id !== action.payload);
    },
    // Set loading state
    setStripeCardLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setTotalStripeCard: (state, action: PayloadAction<number>) => {
      state.total = action.payload; 
    },
  },
});

export const {
  setStripeCards,
  setActiveCard,
  addStripeCard,
  deleteStripeCard,
  setStripeCardLoading,
  setTotalStripeCard
} = stripeCardSlice.actions;

export default stripeCardSlice.reducer;
