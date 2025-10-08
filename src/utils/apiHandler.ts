import { showErrorToast, showSuccessToast } from "./toast";

interface ApiResponse {
  success?: boolean;
  message?: string;
  data?: any; // You can replace `any` with a more specific type based on your data structure
}

interface HandledResponse {
  responseData?: any; // Replace `any` with a specific type if known
  message?: string;
  success?: boolean;
}

export const handleApiResponse = async (
  response: Response,
  showToast: boolean = true // New parameter with a default value
): Promise<HandledResponse> => {
  const data: ApiResponse = await response.json();

  if (response.status === 401) {
    localStorage.clear();
    showErrorToast(data?.message || 'Unauthorized access. Please log in again.');
    window.location.href = '/login';
    throw new Error(data?.message || 'Unauthorized access');
  }

  if (!response.ok) {
    throw new Error(data?.message || 'An error occurred');
  }

  const { success, message, data: responseData } = data;

  // Conditionally show the success toast based on the showToast parameter
  if (success && message && showToast) {
    showSuccessToast(message);
  }

  return { responseData, message, success };
};