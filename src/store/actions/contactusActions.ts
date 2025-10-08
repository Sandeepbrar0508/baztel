
import { handleApiResponse } from '../../utils/apiHandler';
import { showErrorToast } from '../../utils/toast';
import { AppDispatch } from '../store'; 
// Use the base URL from config
const apiUrl = process.env.NEXT_PUBLIC_API_URL;


export const sendContactUs = (body:any) => async (dispatch: AppDispatch) => {
  try {
    const response = await fetch(`${apiUrl}create-contact-us`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    const { responseData, message, success } = await handleApiResponse(response);
    return { responseData };

  } catch (error: any) {
    showErrorToast(error.message); // Show error toast
  }
};
