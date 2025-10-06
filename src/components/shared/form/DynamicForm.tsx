/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo } from "react";
import {
  useForm,
  DefaultValues,
  Resolver,
  FieldError,
  Path,
  FieldValues,
  UseFormRegisterReturn,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";

import { DynamicFormProps, InferFormValues, FormField } from "@/types/form";

interface RendererProps<TFieldValues extends FieldValues = FieldValues>
  extends FormField<TFieldValues> {
  register: UseFormRegisterReturn;
  error?: FieldError;
}

const FormFieldRenderer: React.FC<RendererProps> = React.memo(
  ({ label, name, type, placeholder, options, register, error }) => {
    const baseClass =
      "w-full px-3 py-2 border rounded-lg border-strock focus:outline-none placeholder:text-gray-400 text-black";
    const errorClass = error
      ? "border-red-500 focus:ring-red-400"
      : "border-gray-300 focus:ring-blue-400";

    return (
      <div className="mb-4">
        <label
          htmlFor={name.toString()}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
        </label>

        {type === "textarea" && (
          <textarea
            id={name.toString()}
            placeholder={placeholder}
            {...register}
            className={`${baseClass} ${errorClass}`}
          />
        )}

        {type === "select" && (
          <select
            id={name.toString()}
            {...register}
            className={`${baseClass} ${errorClass}`}
          >
            <option value="">Select {label}</option>
            {options?.map((opt) => (
              <option key={opt.value.toString()} value={opt.value.toString()}>
                {opt.label}
              </option>
            ))}
          </select>
        )}

        {type === "checkbox" && (
          <div className="flex items-center gap-2 mt-2">
            <input
              id={name.toString()}
              type="checkbox"
              {...register}
              className="h-4 w-4 rounded border-gray-300 "
            />
            <label htmlFor={name.toString()} className="text-sm text-gray-700">
              {label}
            </label>
          </div>
        )}

        {type === "radio" && (
          <div className="flex flex-col gap-2 mt-2">
            {options?.map((opt) => (
              <label
                key={opt.value.toString()}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="radio"
                  value={opt.value.toString()}
                  {...register}
                  className="h-4 w-4  border-gray-300 "
                />
                <span className="text-sm text-gray-700">{opt.label}</span>
              </label>
            ))}
          </div>
        )}

        {type === "date" && (
          <input
            id={name.toString()}
            type="date"
            {...register}
            className={`${baseClass} ${errorClass}`}
          />
        )}

        {type === "file" && (
          <input
            id={name.toString()}
            type="file"
            {...register}
            className={`${baseClass} ${errorClass} file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100`}
          />
        )}

        {["text", "email", "password", "number"].includes(type) && (
          <input
            id={name.toString()}
            type={type}
            placeholder={placeholder}
            {...register}
            className={`${baseClass} ${errorClass}`}
          />
        )}

        {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
      </div>
    );
  }
);

FormFieldRenderer.displayName = "FormFieldRenderer";

interface FormFieldLayout<TFieldValues extends FieldValues = FieldValues>
  extends FormField<TFieldValues> {
  layout?: {
    colSpan?: { sm?: number; md?: number; lg?: number; xl?: number };
  };
}

interface GridConfig {
  columns: { sm?: number; md?: number; lg?: number; xl?: number };
  gap?: { x?: number; y?: number };
}

interface PreciseFormProps<
  TSchema extends z.ZodTypeAny,
  TFieldValues extends FieldValues = InferFormValues<TSchema>
> extends Omit<DynamicFormProps<TSchema>, "fields"> {
  fields: FormFieldLayout<TFieldValues>[];
  grid: GridConfig;
  containerClassName?: string;
}

export default function DynamicForm<TSchema extends z.ZodTypeAny>({
  schema,
  fields,
  onSubmit,
  defaultValues,
  grid,
  containerClassName,
}: PreciseFormProps<TSchema>) {
  type TFieldValues = InferFormValues<TSchema>;

  const resolver = useMemo(
    () => zodResolver(schema as any) as unknown as Resolver<TFieldValues>,
    [schema]
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<TFieldValues>({
    resolver,
    defaultValues: defaultValues as DefaultValues<TFieldValues> | undefined,
    mode: "onBlur",
  });

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues as DefaultValues<TFieldValues>);
    }
  }, [defaultValues, reset]);

  const handleFormSubmit = async (data: TFieldValues) => {
    await onSubmit(data);
  };

  // Safe mappings for Tailwind
  const colMap: Record<number, string> = {
    1: "grid-cols-1",
    2: "grid-cols-2 gap-2",
    3: "grid-cols-3 gap-2",
    4: "grid-cols-4 gap-2",
  };

  const gapMap: Record<number, number> = {
    1: 1,
    2: 2,
    3: 3,
    4: 4,
    6: 6,
    8: 8,
  };

  const getGridClasses = () => {
    const { columns, gap } = grid;
    let classes = "grid ";

    if (columns.sm) classes += colMap[columns.sm] + " ";
    if (columns.md) classes += `md:${colMap[columns.md]} `;
    if (columns.lg) classes += `lg:${colMap[columns.lg]} `;
    if (columns.xl) classes += `xl:${colMap[columns.xl]} `;

    if (gap?.x) classes += `gap-x-${gapMap[gap.x] || 4} `;

    if (gap?.y) classes += `gap-y-${gapMap[gap.y] || 4} `;

    if (!gap?.x && !gap?.y) classes += "gap-4";

    return classes.trim();
  };

  const getFieldClasses = (field: FormFieldLayout<TFieldValues>) => {
    if (!field.layout?.colSpan) return "";

    let classes = "";
    const { colSpan } = field.layout;

    if (colSpan.sm) classes += `col-span-${colSpan.sm} `;
    if (colSpan.md) classes += `md:col-span-${colSpan.md} `;
    if (colSpan.lg) classes += `lg:col-span-${colSpan.lg} `;
    if (colSpan.xl) classes += `xl:col-span-${colSpan.xl} `;

    return classes.trim();
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className={`max-w-4xl mx-auto bg-white rounded-2xl border-strok ${
        containerClassName || ""
      }`}
    >
      <div className={getGridClasses()}>
        {fields.map((field) => {
          const fieldError = (errors as Record<string, any>)[
            String(field.name)
          ] as FieldError | undefined;

          return (
            <div key={String(field.name)} className={getFieldClasses(field)}>
              <FormFieldRenderer
                {...field}
                register={register(field.name as Path<TFieldValues>)}
                error={fieldError}
              />
            </div>
          );
        })}
      </div>

      {/* Form actions */}
      <div className="mt-8 flex justify-end space-x-4  pt-6">
        <button
          type="button"
          className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          onClick={() => reset()}
        >
          Reset
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-2 bg-secondary text-white rounded-lg hover:bg-primary transition disabled:opacity-50"
        >
          {isSubmitting
            ? "Saving..."
            : defaultValues
            ? "Update Payment Method"
            : "Submit"}
        </button>
      </div>
    </form>
  );
}
