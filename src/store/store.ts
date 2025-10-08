// src/store/store.ts

import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './RootReducer'; // Ensure this is correctly importing the rootReducer

const store = configureStore({
  reducer: rootReducer,
});

export default store;

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
