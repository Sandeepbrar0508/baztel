export const getAuthToken = (): string | null => {
    try {
      const token = localStorage.getItem('token');
      return token ? token : null; 
    } catch (error) {
      console.error('Error retrieving auth token from localStorage', error);
      return null; // Return null if there's an error
    }
  };