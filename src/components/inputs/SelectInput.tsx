import React, { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';

interface SelectInputProps {
  name: string;
  label?: string;
  labelClass?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
  validation?: Record<string, any>;
  isRequired?: boolean;
  requiredSign?: boolean;
  defaultValue?: string;
}

const SelectInput: React.FC<SelectInputProps> = ({ 
  name, 
  label, 
  labelClass, 
  options, 
  placeholder = '', 
  validation = {}, 
  isRequired = false, 
  requiredSign = false, 
  defaultValue = '' 
}) => {
  const { register, setValue, formState: { errors } } = useFormContext();

  useEffect(() => {
    if (defaultValue) {
      setValue(name, defaultValue);
    }
  }, [defaultValue, name, setValue]);

  const combinedValidation = {
    ...validation,
    required: isRequired ? `${label || 'This field'} is required` : false,
  };

  return (
    <div className="input-outr">
      {label && (
        <label className={labelClass || 'login-label'}>
          {label} {requiredSign && <span className="required">*</span>}
        </label>
      )}
      <select
        className={`form-select ${errors[name] ? 'is-invalid' : ''}`}
        {...register(name, combinedValidation)}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {errors[name] && typeof errors[name]?.message === 'string' && (
        <span className="error-message">{errors[name]?.message}</span>
      )}
    </div>
  );
};

export default SelectInput;
