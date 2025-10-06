/* eslint-disable @typescript-eslint/no-explicit-any */
import type { z } from "zod";
import type { FieldValues, Path, DefaultValues } from "react-hook-form";

export type FieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "textarea"
  | "select"
  | "checkbox"
  | "radio"
  | "date"
  | "file";

export interface FormOption {
  label: string;
  value: string | number | boolean;
}

export interface FormField<TFieldValues extends FieldValues = FieldValues> {
  name: Path<TFieldValues>;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: FormOption[];
 layout?: {
    colSpan?: { sm?: number; md?: number; lg?: number; xl?: number };
    }
  props?: Record<string, any>;
}


export type InferFormValues<TSchema extends z.ZodTypeAny> =
  z.infer<TSchema> extends FieldValues ? z.infer<TSchema> : Record<string, any>;

export interface DynamicFormProps<
  TSchema extends z.ZodTypeAny,
  TFieldValues extends FieldValues = InferFormValues<TSchema>
> {
  schema: TSchema;
  fields: FormField<TFieldValues>[];
  onSubmit: (data: TFieldValues) => Promise<void> | void;
  defaultValues?: DefaultValues<TFieldValues>;
}
