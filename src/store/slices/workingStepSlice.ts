// src/store/slices/workingStepSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface WorkingStepState {
  workingSteps: any[]; // Replace `any[]` with the specific type for your workingSteps if known
  loading: boolean;
}

const initialState: WorkingStepState = {
  workingSteps: [],
  loading: false,
};

const workingStepSlice = createSlice({
  name: 'workingStep',
  initialState,
  reducers: {
    setWorkingStep: (state, action: PayloadAction<any[]>) => { // Replace `any[]` with the specific type for your workingSteps
      state.workingSteps = action.payload;
    },
    clearWorkingStep: (state) => {
      state.workingSteps = [];
    },
    setWorkingStepLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    clearWorkingStepLoading: (state) => {
      state.loading = false;
    },
  },
});

export const { clearWorkingStep, setWorkingStep, setWorkingStepLoading, clearWorkingStepLoading } = workingStepSlice.actions;
export default workingStepSlice.reducer;
