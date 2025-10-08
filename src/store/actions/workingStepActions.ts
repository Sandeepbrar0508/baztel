import { handleApiResponse } from '../../utils/apiHandler';
import { setWorkingStep, setWorkingStepLoading, clearWorkingStepLoading, clearWorkingStep } from '../slices/workingStepSlice';
import { showErrorToast } from '../../utils/toast';
import { AppDispatch } from '../store'; // Adjust the import path as necessary

// Use the base URL from config
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

interface WorkingStepParams {
  limit: any;
}

export const getWorkingStep = (params: WorkingStepParams) => async (dispatch: AppDispatch) => {
  try {
    dispatch(clearWorkingStep());
    dispatch(setWorkingStepLoading(true));

    const response = await fetch(`${apiUrl}get-working-step-list?limit=${params.limit}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const data = await handleApiResponse(response);
    dispatch(setWorkingStep(data?.responseData?.data));
    dispatch(clearWorkingStepLoading());

  } catch (error: any) {
    showErrorToast(error.message); // Show error toast
    dispatch(clearWorkingStepLoading());
  }
};
