import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PackageState {
  packages: any[];
  country: any;
  loading: boolean;
  topUpPackages: any[];
  selectedPackage: any[];
  packageType: string;
  error: string | null; // Add error property
}

const initialState: PackageState = {
  packages: [],
  country: {},
  loading: true,
  topUpPackages: [],
  selectedPackage: [],
  packageType: '',
  error: null, // Initialize error state
};

const packageSlice = createSlice({
  name: 'package',
  initialState,
  reducers: {
    setCountry: (state, action: PayloadAction<any>) => {
      state.country = action.payload;
    },
    setPackage: (state, action: PayloadAction<any[]>) => {
      state.packages = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setTopUpPackages: (state, action: PayloadAction<any[]>) => {
      state.topUpPackages = action.payload; 
    },
    setSelectedPackage: (state, action: PayloadAction<any[]>) => {
      state.selectedPackage = action.payload;
    },
    setPackageType: (state, action: PayloadAction<string>) => {
      state.packageType = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => { // Add a reducer to set error
      state.error = action.payload;
    }
  },
});

// Export actions and reducer
export const { 
  setCountry, 
  setPackage, 
  setLoading, 
  setTopUpPackages, 
  setSelectedPackage, 
  setPackageType, 
  setError // Export the error setter
} = packageSlice.actions;

export default packageSlice.reducer;
