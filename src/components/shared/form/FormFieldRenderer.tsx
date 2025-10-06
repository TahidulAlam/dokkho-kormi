/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";
import React, { useState } from "react";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { FormField } from "@/types/form";

interface Props extends FormField {
  register: UseFormRegisterReturn;
  error?: FieldError;
}

const FormFieldRenderer: React.FC<Props> = React.memo(
  ({ label, name, type, placeholder, options, register, error }) => {
    const inputClass =
      "w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 transition";
    const validationClass = error
      ? "border-red-500 focus:ring-red-400"
      : "border-gray-300 focus:ring-blue-400";

    const commonProps = {
      id: name,
      "aria-invalid": !!error,
      ...register,
      className: `${inputClass} ${validationClass}`,
    };

    return (
      <div className="mb-4">
        {type !== "checkbox" && (
          <label
            htmlFor={name}
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            {label}
          </label>
        )}

        {/* Textarea */}
        {type === "textarea" && (
          <textarea {...commonProps} placeholder={placeholder} />
        )}

        {/* Select */}
        {type === "select" && (
          <select {...commonProps}>
            <option value="">Select {label}</option>
            {options?.map((opt) => (
              <option key={opt.value.toString()} value={opt.value.toString()}>
                {opt.label}
              </option>
            ))}
          </select>
        )}

        {/* Checkbox */}
        {type === "checkbox" && (
          <div className="flex items-center gap-2">
            <input
              id={name}
              type="checkbox"
              {...register}
              className="h-4 w-4"
            />
            <label htmlFor={name} className="text-sm text-gray-700">
              {label}
            </label>
          </div>
        )}

        {/* Radio */}
        {type === "radio" && (
          <div className="flex flex-col gap-1">
            {options?.map((opt) => (
              <label
                key={opt.value.toString()}
                className="flex items-center gap-2"
              >
                <input
                  type="radio"
                  value={opt.value.toString()}
                  {...register}
                  className="h-4 w-4"
                />
                {opt.label}
              </label>
            ))}
          </div>
        )}

        {/* Date & File */}
        {(type === "date" || type === "file") && (
          <input {...commonProps} type={type} />
        )}

        {/* Password with show/hide */}
        {type === "password" && (
          <PasswordInput
            commonProps={commonProps}
            placeholder={placeholder}
            error={error}
          />
        )}

        {/* Text-like Inputs (excluding password) */}
        {["text", "email", "number"].includes(type) && (
          <input {...commonProps} type={type} placeholder={placeholder} />
        )}

        {/* Error Message */}
        {error && type !== "password" && (
          <p className="text-red-500 text-xs mt-1" role="alert">
            {error.message}
          </p>
        )}
      </div>
    );
  },
  (prev, next) =>
    prev.error?.message === next.error?.message &&
    prev.register.name === next.register.name &&
    prev.type === next.type
);

FormFieldRenderer.displayName = "FormFieldRenderer";

interface PasswordInputProps {
  commonProps: any;
  placeholder?: string;
  error?: FieldError;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  commonProps,
  placeholder,
  error,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <input
        {...commonProps}
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
      />
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute inset-y-0 right-0 flex items-center pr-3 text-sm text-gray-600 hover:text-gray-800"
        aria-label={showPassword ? "Hide password" : "Show password"}
      >
        {showPassword ? "Hide" : "Show"}
      </button>
      {error && (
        <p className="text-red-500 text-xs mt-1" role="alert">
          {error.message}
        </p>
      )}
    </div>
  );
};

export default FormFieldRenderer;
