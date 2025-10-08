import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { LOGOUT } from '../actions/authActions';

interface PackageNetwork {
  locationLogo?: string;
  locationName?: string;
  operatorList: {
    networkType?: string;
    operatorName?: string;
  }[];
}

interface PackageList {
  packageName?: string;
  packageCode?: string;
  slug?: string;
  duration?: number;
  volume?: string;
  locationCode?: string;
  createTime?: string;
  country?: {
    id?: number;
    code?: string;
    name?: string;
    flag?: string;
  };
  markup_retail_price?: number;
  markup_retail_price_aud?: number;
  location_network_list: PackageNetwork[];
}

interface EsimDetails {
  esimTranNo?: string;
  orderNo?: string;
  transactionId?: string;
  imsi?: string;
  iccid?: string;
  smsStatus?: number;
  msisdn?: string;
  ac?: string;
  qrCodeUrl?: string;
  shortUrl?: string;
  smdpStatus?: string;
  eid?: string;
  activeType?: number;
  dataType?: number;
  activateTime?: string;
  expiredTime?: string;
  totalVolume?: number;
  totalDuration?: number;
  durationUnit?: string;
  orderUsage?: number;
  esimStatus?: string;
  pin?: string;
  puk?: string;
  // apn?: string;
  packageList?: PackageList[];
}


// State type for the slice
interface EsimState {
  activeEsim: EsimDetails | [];
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: EsimState = {
  activeEsim: [], 
  loading: false,
  error: null,
};

const activeEsimSlice = createSlice({
  name: 'activeEsim',
  initialState,
  reducers: {
    // Set the active eSIM
    setActiveEsim: (state, action: PayloadAction<EsimDetails | []>) => {
      state.activeEsim = action.payload; 
      state.error = null; 
    },
    
    // Set loading state
    setActiveEsimLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    // Set error state
    setActiveEsimError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload; 
    },
  },
  extraReducers: (builder) => {
    builder.addCase(LOGOUT, (state) => {
      state.activeEsim = [];
    });
  },
});

// Export actions and reducer
export const {
  setActiveEsim,
  setActiveEsimLoading,
  setActiveEsimError,
} = activeEsimSlice.actions;

export default activeEsimSlice.reducer;
