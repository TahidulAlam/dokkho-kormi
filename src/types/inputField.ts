 
import React from 'react';
import { BaseComponentProps } from './type';

export interface FormFieldProps {
  label?: string;
  placeholder?: string;
  error?: string | null;
}

export interface InputFieldProps extends BaseComponentProps, FormFieldProps {
  type?: 'text' | 'password' | 'email' | 'number';
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  rightIcon?: React.ReactNode;
  disabled?: boolean;
  required?: boolean;
}
