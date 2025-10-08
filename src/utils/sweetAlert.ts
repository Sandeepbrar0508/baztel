import Swal from 'sweetalert2';

/**
 * Displays a confirmation dialog using SweetAlert2.
 *
 * @param title - The title of the alert.
 * @param text - The confirmation message.
 * @param confirmText - The text for the confirm button (default: 'Yes, confirm it!').
 * @param cancelText - The text for the cancel button (default: 'No, cancel!').
 * @param confirmButtonColor - The color for the confirm button (default: '#3085d6').
 * @param cancelButtonColor - The color for the cancel button (default: '#d33').
 * @returns A promise that resolves to true if the user confirms, or false if the user cancels.
 */
export const confirmAction = async (
  title: string,
  text: string,
  confirmText = 'Yes, confirm it!',
  cancelText = 'No, cancel!',
  confirmButtonColor = '#7E75F1',
  cancelButtonColor = '#d33'
): Promise<boolean> => {
  const result = await Swal.fire({
    title,
    text,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor,
    cancelButtonColor,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
  });

  return result.isConfirmed;
};
