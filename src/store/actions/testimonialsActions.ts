
import { handleApiResponse } from '../../utils/apiHandler';
import { setTestimonial } from '../slices/testimonialsSlice';
import { showErrorToast } from '../../utils/toast';
import { AppDispatch } from '../store'; // Adjust the import path as necessary

// Use the base URL from config
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

interface TestimonialParams {
  limit: number;
}

export const getTestimonials = (params: TestimonialParams) => async (dispatch: AppDispatch) => {
  try {
    const response = await fetch(`${apiUrl}get-testimonials-list?limit=${params.limit}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const data = await handleApiResponse(response);
    dispatch(setTestimonial(data?.responseData?.data));
  } catch (error: any) {
    showErrorToast(error.message); // Show error toast
  }
};
