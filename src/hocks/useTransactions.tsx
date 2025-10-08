import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store'; // Adjust the path to your store
import { getTransactions } from '../store/actions/stripeActions';
import useApiCall from './useApiCall';

const useTransactions = (page: number, limit: number) => {
  const dispatch = useDispatch<AppDispatch>();
  
  const transactionsData = useSelector((state: RootState) => state.transactions);
  const { transactions, loading, error, total } = transactionsData || { transactions: [], loading: false, error: null, total: 0 };

  useEffect(() => {
    dispatch(getTransactions(page, limit));
  }, [dispatch, page, limit]);

  return { transactions, loading, error, total }; // Return transactions, loading, error, and total count
};

export default useTransactions;

