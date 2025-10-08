// src/store/slices/countrySlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CountryState {
  countries: any[]; // Replace `any[]` with the specific type for your countries if known
  loading: boolean;
  headerCountries: any[];
  regional:any[]; 
  global:any[]; 
  selectedCountry: any | null;
}

const initialState: CountryState = {
  countries: [],
  loading: false,
  headerCountries: [],
  regional:[],
  global: [],
  selectedCountry: null,
};

const countrySlice = createSlice({
  name: 'country',
  initialState,
  reducers: {
    setCountries: (state, action: PayloadAction<any[]>) => { // Replace `any[]` with the specific type for your countries
      state.countries = action.payload;
    },
    setHeaderCountries: (state, action: PayloadAction<any[]>) => { // Replace `any[]` with the specific type if known
      state.headerCountries = action.payload;
    },
    clearCountries: (state) => {
      state.countries = [];
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setRegional: (state, action: PayloadAction<any[]>) => { // Replace `any[]` with the specific type for your countries
      state.regional = action.payload;
    },
    setGlobal: (state, action: PayloadAction<any[]>) => { // Replace `any[]` with the specific type for your countries
      state.global = action.payload;
    },
    setSelectedCountry: (state, action: PayloadAction<any>) => {
      state.selectedCountry = action.payload;
    }
  },
});

export const { setCountries, clearCountries, setHeaderCountries, setLoading ,setRegional,setGlobal,setSelectedCountry } = countrySlice.actions;
export default countrySlice.reducer;
