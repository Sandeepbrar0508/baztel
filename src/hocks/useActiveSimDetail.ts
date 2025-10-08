import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/store/store'; 
import { getEsimDetails } from "@/store/actions/packageActions";

const useActiveSimDetail = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState<string | null>(null);

  const isAuthenticated = useSelector((state: RootState) => !!state.auth.user);
  const activeEsimDetail = useSelector((state: RootState) => state.activeEsim);
  const activeEsim = activeEsimDetail?.activeEsim || [];
  
  useEffect(() => {
    if (isAuthenticated) {
      const fetchData = async () => {
        setLoading(true);
        setError(null); // Reset error state

        try {
          await dispatch(getEsimDetails());
        } catch (err) {
          console.error(err);
          setError('Failed to fetch eSIM details');
        } finally {
          setLoading(false); // Set loading to false once fetch is complete
        }
      };

      fetchData();
    } else {
      setLoading(false); // Ensure loading is false if user is not authenticated
    }
  }, [dispatch, isAuthenticated]);

  return { activeEsim, loading, error };
};

export default useActiveSimDetail;
