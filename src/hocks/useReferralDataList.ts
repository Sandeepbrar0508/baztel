import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/store/store'; 
import { getReferralEsims, getReferralPayments, getReferralRegistrations, getReferralSales } from '@/store/actions/influencerActions';

type FetchType = 'esims' | 'payments' | 'registers' | 'sales';

interface ReferralParams {
  type: FetchType; 
  page?: number; 
  limit?: number; 
  search?: string;
  startDate?: string;  
  endDate?: string;
}

const useReferralDataList = ({ type, page, limit, search, startDate, endDate }: ReferralParams) => {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth.token);

  const dataSelector = useMemo(() => {
    switch (type) {
      case 'esims':
        return (state: RootState) => state.referralEsims;
      case 'payments':
        return (state: RootState) => state.referralPayments;
      case 'registers':
        return (state: RootState) => state.referralRegistrations;
      case 'sales':
        return (state: RootState) => state.referralSales;
      default:
        throw new Error(`Unknown type: ${type}`);
    }
  }, [type]);

  const { data, loading, error, total } = useSelector(dataSelector);

  useEffect(() => {
    if (auth) {
      const actionMap = {
        esims: getReferralEsims,
        payments: getReferralPayments,
        registers: getReferralRegistrations,
        sales: getReferralSales,
      };
      const fetchAction = actionMap[type];
      if (fetchAction){
        const params = {
          page,
          limit,
          search,
          startDate,
          endDate,
        };
        dispatch(fetchAction(params));
      } 
    }
  }, [auth, dispatch, page, limit, search, type,startDate, endDate]);

  return { data: data || [], loading, error, total };
};

export default useReferralDataList;
