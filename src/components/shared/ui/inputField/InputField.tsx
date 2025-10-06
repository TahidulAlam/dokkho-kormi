import { FormFieldProps } from "@/types/inputField";
import { BaseComponentProps } from "@/types/type";
import React from "react";

interface InputFieldProps extends BaseComponentProps, FormFieldProps {
  type?: "text" | "password" | "email" | "number";
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  rightIcon?: React.ReactNode;
  disabled?: boolean;
  required?: boolean;
}

const InputField: React.FC<InputFieldProps> = React.memo(
  ({
    label,
    type = "text",
    placeholder,
    value,
    onChange,
    className = "",
    rightIcon = null,
    error = null,
    disabled = false,
    required = false,
    ...props
  }) => (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={`w-full p-3 border rounded-lg text-black focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 focus:outline-none ${
            error ? "border-red-300" : "border-gray-300"
          } ${disabled ? "bg-gray-100 cursor-not-allowed" : ""}`}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            {rightIcon}
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  )
);

InputField.displayName = "InputField";

export default InputField;
