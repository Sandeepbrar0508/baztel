// validations.ts
export const PASSWORD_VALIDATION = {
  required: 'Password is required',
  pattern: {
    value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    message: 'Password must have at least 8 characters, including 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character.',
  },
  maxLength: {
    value: 20, // Set the maximum number of characters here
    message: 'Password must not exceed 20 characters.',
  },
};
  
  export const EMAIL_VALIDATION = {
    required: 'Email is required',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Enter a valid email address.',
    },
  };
  
  export const TEXT_VALIDATION = (placeholder?: string, isRequired: boolean = false) => {
    const validationRules: any = {
      
    };
  
    if (isRequired) {
      validationRules.required = `${placeholder} is required.`;
    }
  
    return validationRules;
  };
  
  