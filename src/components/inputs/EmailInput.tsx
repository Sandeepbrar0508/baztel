import React from 'react';
import { useFormContext } from 'react-hook-form';
import { EMAIL_VALIDATION } from '../../validations/common';

interface EmailInputProps {
  name: string;
  label?: string; // Optional label
  labelClass?: string; // Optional label class
  placeholder?: string; // Optional placeholder
  readOnly?: boolean; // Optional prop to make the input read-only
  requiredSign?: boolean; // Optional prop to make the input read-only
}

const EmailInput: React.FC<EmailInputProps> = ({ name, label,labelClass, placeholder = '', readOnly = false, requiredSign = false}) => {
  const { register, formState: { errors } } = useFormContext();

  return (
    <>
      {label ? (
        <div className="input-outr">
          <label className={labelClass ? labelClass : 'login-label'}>
            {label} {requiredSign && <span className="required">*</span>} {/* Optional red * */}
          </label>
          <div className="input-outr">
            <input
              type="email"
              className={`login-input mb-4 ${errors[name] ? 'is-invalid' : ''}`}
              placeholder={placeholder}
              {...register(name, EMAIL_VALIDATION)}
              readOnly={readOnly} // Set the input as read-only based on the prop
            />
            {errors[name] && typeof errors[name]?.message === 'string' && (
              <span className="error-message">{errors[name]?.message}</span>
            )}
          </div>
        </div>
      ) : (
        <>
          <input
            type="email"
            className={`login-input mb-4 ${errors[name] ? 'is-invalid' : ''}`}
            placeholder={placeholder}
            {...register(name, EMAIL_VALIDATION)}
            readOnly={readOnly} // Set the input as read-only based on the prop
          />
          {errors[name] && typeof errors[name]?.message === 'string' && (
            <span className="error-message">{errors[name]?.message}</span>
          )}
        </>
      )}
    </>
  );
};

export default EmailInput;
