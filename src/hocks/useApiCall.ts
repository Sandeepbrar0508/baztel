import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../store/store'; // Adjust the path to your store

const useApiCall = (action: () => any) => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(action());
  }, [dispatch, action]);
};

export default useApiCall;