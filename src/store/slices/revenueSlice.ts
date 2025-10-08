import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface RegisterationStats {
    total_registrations: number;
    registration_percentage_change: number;
    registration_status: string;
}

interface EsimStats {
    total_esims: number;
    esim_percentage_change: number;
    esim_status: string;
}

interface RunningEsimStats {
    total_running_esims: number;
    running_esim_percentage_change: number;
    running_esim_status: string;
}

interface RevenueStats {
    total_revenue: number;
    revenue_percentage_change: number;
    revenue_status: string;
}

interface RevenueState {
    revenue: any[];
    isLoading: boolean;
    isStatsLoading: boolean;
    error: string | null;
    total: number;
    revenueStats: {
        registeration_stats: RegisterationStats;
        esim_stats: EsimStats;
        running_esim_stats: RunningEsimStats;
        revenue_stats: RevenueStats;
      } | null;
}

const initialState: RevenueState = {
    revenue: [],
    isLoading: false,
    isStatsLoading: false,
    error: null,
    total: 0,
    revenueStats: null,
};

const revenueSlice = createSlice({
    name: 'revenue',
    initialState,
    reducers: {
        // Set all referral eSIMs
        setRevenue: (state, action: PayloadAction<any[]>) => {
            state.revenue = action.payload;
        },
        // Set loading state
        setRevenueLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },
        // Set error state
        setRevenueError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },
        setRevenueStats: (state, action: PayloadAction<RevenueState['revenueStats']>) => {
            state.revenueStats = action.payload;
        },
        setStatsLoading: (state, action: PayloadAction<boolean>) => {
            state.isStatsLoading = action.payload;
        },

    },
});

export const {
    setRevenue,
    setRevenueLoading,
    setRevenueError,
    setRevenueStats,
    setStatsLoading,
} = revenueSlice.actions;

export default revenueSlice.reducer;
