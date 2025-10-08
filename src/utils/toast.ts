import { toast } from 'react-toastify';

let isToastVisible = false;  

export const showErrorToast = (message: string): void => {
  if (isToastVisible) {
    return; 
  }

  isToastVisible = true;  

  toast.error(message, {
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    onClose: () => {
      isToastVisible = false;  
    }
  });
};

export const showSuccessToast = (message: string): void => {
  if (isToastVisible) {
    return; 
  }

  isToastVisible = true;  

  toast.success(message, {
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    onClose: () => {
      isToastVisible = false;  
    }
  });
};
