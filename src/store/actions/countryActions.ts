// src/store/actions/countryActions.ts

import { handleApiResponse } from '../../utils/apiHandler';
import { setCountries, setHeaderCountries, clearCountries, setLoading ,setGlobal,setRegional, setSelectedCountry} from '@/store/slices/countrySlice';
import { showErrorToast } from '../../utils/toast';
import { AppDispatch } from '../store'; 

// Use the base URL from config
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

interface CountryParams {
  search: any;
  limit: number;
  is_popular: any;
}

export const getCountries = (params: CountryParams) => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));
    dispatch(clearCountries());
    dispatch(setGlobal([]));
    dispatch(setRegional([]));

    const response = await fetch(
      `${apiUrl}get-countries-list?search=${encodeURIComponent(params.search)}&limit=${params.limit}&is_popular=${params.is_popular ? 1 : 0}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await handleApiResponse(response);

    if (data?.responseData) {
      dispatch(setCountries(data.responseData.countries || []));
      dispatch(setGlobal(data.responseData.global || []));
      dispatch(setRegional(data.responseData.regional || []));
    } else {
      throw new Error("Invalid response data");
    }
  } catch (error) {
    dispatch(clearCountries());
    showErrorToast(error instanceof Error ? error.message : "Failed to fetch countries");
  } finally {
    dispatch(setLoading(false));
  }
};


export const getHeaderCountries = (params: Omit<CountryParams, 'is_popular'>) => async (dispatch: AppDispatch) => {
  try {
    const response = await fetch(`${apiUrl}get-countries-list?search=${params.search}&limit=${params.limit}&is_popular=1`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const data = await handleApiResponse(response);
    dispatch(setHeaderCountries(data?.responseData?.countries));
    dispatch(setRegional(data?.responseData?.regional));

  } catch (error: any) {
    showErrorToast(error.message); // Show error toast
  }
};

export const getCountryCode = (slug: string) => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));

    const response = await fetch(`${apiUrl}get-country-code?slug=${slug}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await handleApiResponse(response);
    if (data?.responseData) {
      dispatch(setSelectedCountry(data.responseData));
    } else {
      throw new Error("No package received.");
    }
  } catch (error: any) {
    showErrorToast(error.message);
  } finally {
    setLoading(false);
  }
};
