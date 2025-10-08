import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { getHeaderCountries } from '../store/actions/countryActions';

const useHeaderCountries = () => {
  const dispatch = useDispatch<AppDispatch>(); // Type the dispatch to match your store
  const data = useSelector((state: RootState) => state.country?.headerCountries);

  useEffect(() => {
    dispatch(getHeaderCountries({ search: '', limit: 28 }));
  }, [dispatch]);

  return data;
};

export default useHeaderCountries;
