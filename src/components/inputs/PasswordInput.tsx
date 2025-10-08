import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { PASSWORD_VALIDATION } from '../../validations/common';

interface PasswordInputProps {
  name: string;
  label?: string; // Optional label
  placeholder?: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({ name, label, placeholder }) => {
  const { register, formState: { errors } } = useFormContext();
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => setShowPassword(!showPassword);

  return (
    <>
      {label ? (
        <div className="input-outr">
          <label className="login-label">{label}</label>
          <div className="input-outr">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder={placeholder}
              className={`login-input mb-4 ${errors[name] ? 'is-invalid' : ''}`}
              {...register(name, PASSWORD_VALIDATION)}
            />
            <a className="show-text" onClick={toggleShowPassword}>
              <i className={showPassword ? "fas fa-eye" : "fas fa-eye-slash"}></i>
            </a>
            {errors[name] && typeof errors[name]?.message === 'string' && (
              <span className="error-message">{errors[name]?.message}</span>
            )}
          </div>
        </div>
      ) : (
        <>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder={placeholder}
            className={`login-input mb-4 ${errors[name] ? 'is-invalid' : ''}`}
            {...register(name, PASSWORD_VALIDATION)}
          />
          <a className="show-text" onClick={toggleShowPassword}>
          <i className={showPassword ? "fas fa-eye" : "fas fa-eye-slash"}></i>
          </a>
          {errors[name] && typeof errors[name]?.message === 'string' && (
            <span className="error-message">{errors[name]?.message}</span>
          )}
        </>
      )}
    </>
  );
};

export default PasswordInput;
