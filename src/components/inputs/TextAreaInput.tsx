import React from 'react';
import { useFormContext } from 'react-hook-form';
import { TEXT_VALIDATION } from '../../validations/common';

interface TextAreaInputProps {
  name: string;
  label?: string; // Optional prop
  labelClass?: string; // Optional label class
  placeholder?: string; // Optional prop
  validation?: Record<string, any>;
  isRequired?: boolean;
  requiredSign?: boolean;
}


const TextAreaInput: React.FC<TextAreaInputProps> = ({ name, label, labelClass, placeholder = '', validation = {}, isRequired = false, requiredSign = false }) => {
  const { register, formState: { errors } } = useFormContext();

  const defaultValidation = TEXT_VALIDATION(placeholder, isRequired);

  // Combine default validation and the additional validation passed as props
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
          </label>
          <textarea
            className={`login-input mb-4 ${errors[name] ? 'is-invalid' : ''}`}
            placeholder={placeholder}
            {...register(name, combinedValidation)}
          />
          {errors[name] && typeof errors[name]?.message === 'string' && (
            <span className="error-message">{errors[name]?.message}</span>
          )}
        </div>
      ) : (
        <>
          <textarea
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

export default TextAreaInput;
