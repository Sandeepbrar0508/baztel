import React from 'react';
import { useFormContext } from 'react-hook-form';
import { TEXT_VALIDATION } from '../../validations/common';

interface TextInputProps {
  name: string;
  label?: string; // Optional label
  labelClass?: string; // Optional label class
  placeholder?: string; // Optional placeholder
  validation?: Record<string, any>;
  isRequired?: boolean; // Optional prop to mark the field as required
  requiredSign?: boolean; // Optional prop to mark the field as required
}

const TextInput: React.FC<TextInputProps> = ({ name, label,labelClass, placeholder = '', validation = {}, isRequired = false, requiredSign = false }) => {
  const { register, formState: { errors } } = useFormContext();

  const defaultValidation = TEXT_VALIDATION(placeholder, isRequired);

  // Combine and dynamically update validation messages
  const combinedValidation = {
    ...defaultValidation,
    ...validation,
    validate: {
      noSpaces: (value: string) =>
        (isRequired && value.trim().length > 0) || // Requires non-space content if required
        (!isRequired && (!value || value.trim().length > 0)) || // Allows empty but no spaces if not required
        `${label || 'This field'} cannot contain only spaces`, // Error message if only spaces
    },
  };

  return (
    <>
      {label ? (
        <div className="input-outr">
           <label className={labelClass ? labelClass : 'login-label'}>
            {label} {requiredSign && <span className="required">*</span>}
             {/* Add red * for required fields */}
          </label>
          <input
            type="text"
            className={`labelClass login-input mb-4 ${errors[name] ? 'is-invalid' : ''}`}
            placeholder={placeholder}
            {...register(name, combinedValidation)}
          />
          {errors[name] && typeof errors[name]?.message === 'string' && (
            <span className="error-message">{errors[name]?.message}</span>
          )}
        </div>
      ) : (
        <>
          <input
            type="text"
            className={`login-input mb-4 ${errors[name] ? 'is-invalid' : ''}`}
            placeholder={placeholder}
            {...register(name, combinedValidation)}
          />
          {errors[name] && typeof errors[name]?.message === 'string' && (
            <span className="error-message">{errors[name]?.message}</span>
          )}
        </>
      )}
    </>
  );
};

export default TextInput;
