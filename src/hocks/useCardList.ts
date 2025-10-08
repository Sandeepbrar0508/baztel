import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store'; 
import { getStripeCards } from '../store/actions/stripeActions';

const useCardList = (page: number, limit: number) => {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth.token); // Get auth token from the state
  const { stripeCards, loading, error, total } = useSelector((state: RootState) => state.stripeCard); // Destructure to get loading and error

  useEffect(() => {
    if (auth) {
      dispatch(getStripeCards(page, limit)); // Fetch cards only if the user is authenticated
    }
  }, [auth, dispatch, page, limit]);

  return { cards: stripeCards || [], loading, error, total }; // Return cards, loading state, error, and total count
};

export default useCardList;
