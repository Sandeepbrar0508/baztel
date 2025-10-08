import { handleApiResponse } from '../../utils/apiHandler';
import { setFaq, setFaqLoading, clearFaqLoading, clearFaq, setFaqPagination } from '../slices/faqSlice';
import { showErrorToast } from '../../utils/toast';
import { AppDispatch } from '../store'; 

// Use the base URL from config
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

interface FaqParams {
  limit: any;
  type?: any;
  id?:any;
  search?: any;
  page?: any;
}

export const getFaqs = (params: FaqParams) => async (dispatch: AppDispatch) => {
  try {
    dispatch(clearFaq());
    dispatch(setFaqLoading(true));

    const response = await fetch(`${apiUrl}get-faqs-list?limit=${params.limit?? 10}&type=${params.type}&id=${params.id??''}
      &search=${params.search??''}&page=${params.page??1}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const data = await handleApiResponse(response);
    dispatch(setFaq(data?.responseData?.data || []));
    dispatch(setFaqPagination(data?.responseData));
    dispatch(clearFaqLoading());

  } catch (error: any) {
    showErrorToast(error.message); // Show error toast
    dispatch(clearFaqLoading());
  }
};
