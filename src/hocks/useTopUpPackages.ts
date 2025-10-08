import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/store/store';
import { getTopUpPackages } from "@/store/actions/packageActions"; // Adjust the import path accordingly
import { setTopUpPackages, setError } from '@/store/slices/packageSlice'; // Import setError action

interface TopUpParams {
  search: string;
  limit: number;
  is_popular: boolean; 
}

const useTopUpPackages = (planId?: string, limit?: number) => {
  const dispatch = useDispatch<AppDispatch>();

  const { topUpPackages, loading, error } = useSelector((state: RootState) => state.package);

  useEffect(() => {
    const fetchTopUpPackages = async () => {
      if (!planId || limit === undefined) return; // Ensure planId and limit are defined

      dispatch(setTopUpPackages([])); // Clear previous top-up packages
      dispatch(setError(null)); 

      try {
       
        await dispatch(getTopUpPackages({ search: "", limit, is_popular: false }));
      } catch (err: any) {
        console.error(err); // Log any errors
        dispatch(setError(err.message || 'Failed to fetch top-up packages')); // Set error message
      }
    };

    fetchTopUpPackages();
  }, []); // Dependency array includes dispatch, planId, and limit

  return { topUpPackages, loading, error };
};

export default useTopUpPackages;
