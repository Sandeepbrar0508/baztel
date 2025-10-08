// src/store/RootReducer.ts

import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import countryReducer from './slices/countrySlice'; 
import faqReducer from './slices/faqSlice'; 
import workingStepReducer from './slices/workingStepSlice'; 
import testimonialReducer from './slices/testimonialsSlice'; 
import packageReducer from './slices/packageSlice'; 
import stripeCardReducer from './slices/stripeCardSlice'; 
import transactionsReducer from './slices/transactionsSlice'; 
import activeEsimReducer from './slices/activeEsimSlice'; 
import referralEsimReducer from './slices/referralEsimSlice'; 
import referralSaleReducer from './slices/referralSaleSlice'; 
import referralPaymentReducer from './slices/referralPaymentSlice'; 
import referralRegistrationReducer from './slices/referralRegistrationSlice'; 
import revenueReducer from './slices/revenueSlice'; 

const rootReducer = combineReducers({
  auth: authReducer,
  country: countryReducer,
  faq: faqReducer,
  workingStep: workingStepReducer,
  testimonial: testimonialReducer,
  package:packageReducer,
  stripeCard:stripeCardReducer,
  transactions: transactionsReducer,
  activeEsim: activeEsimReducer,
  referralEsims: referralEsimReducer,
  referralSales: referralSaleReducer,
  referralPayments: referralPaymentReducer,
  referralRegistrations: referralRegistrationReducer,
  revenue: revenueReducer
});

export default rootReducer;

export type RootState = ReturnType<typeof rootReducer>;
