"use client";
import DynamicForm from "@/components/shared/form/DynamicForm";
import Title from "@/components/shared/ui/title/Title";
import { FormField } from "@/types/form";
import React from "react";
import { z } from "zod";

const passwordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(6, "Current password must be at least 6 characters."),
    newPassword: z
      .string()
      .min(8, "New password must be at least 8 characters.")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter.")
      .regex(/[a-z]/, "Must contain at least one lowercase letter.")
      .regex(/[0-9]/, "Must contain at least one number.")
      .regex(/[@$!%*?&]/, "Must contain at least one special character."),
    confirmNewPassword: z.string().min(8, "Please confirm your new password."),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords do not match.",
    path: ["confirmNewPassword"],
  });

type PasswordFormValues = z.infer<typeof passwordSchema>;

const passwordFields: FormField<PasswordFormValues>[] = [
  {
    name: "currentPassword",
    label: "Current Password",
    type: "password",
    layout: { colSpan: { sm: 1, md: 2, lg: 4 } },
  },
  {
    name: "newPassword",
    label: "New Password",
    type: "password",
    layout: { colSpan: { sm: 1, md: 1, lg: 4 } },
  },
  {
    name: "confirmNewPassword",
    label: "Confirm New Password",
    type: "password",

    layout: { colSpan: { sm: 1, md: 1, lg: 4 } },
  },
];

const PasswordUpdateForm = () => {
  const handlePasswordUpdate = (data: PasswordFormValues) => {
    alert(`Password updated successfully!\n` + JSON.stringify(data, null, 2));
  };

  return (
    <div>
      <Title className="text-start !text-2xl px-8 pb-2">Change Password</Title>
      <h1 className="text-secondary px-8 mb-6">
        Update your password for enhanced security.
      </h1>
      <DynamicForm
        schema={passwordSchema}
        grid={{
          columns: { sm: 1, md: 1, lg: 1 },
          gap: { x: 6, y: 6 },
        }}
        fields={passwordFields}
        onSubmit={handlePasswordUpdate}
        containerClassName="border border-gray-200 rounded-lg p-6"
      />
    </div>
  );
};

export default PasswordUpdateForm;
