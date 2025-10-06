/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import DynamicForm from "@/components/shared/form/DynamicForm";
import { FormField } from "@/types/form";
import React from "react";
import { z } from "zod";

const userSettingsSchema = z.object({
  image: z
    .file()
    .refine((file) => file.size < 5000000, {
      message: "File can't be bigger than 5MB.",
    })
    .refine(
      (file) => ["image/jpeg", "image/png", "image/jpg"].includes(file.type),
      {
        message: "File format must be either jpg, jpeg lub png.",
      }
    ),
  fullName: z.string().min(19, "Enter Your Full Name"),
  jobTitle: z.string().min(19, "Enter Your Job Title"),
  gender: z.string().min(19, "Enter Your Gender"),
  nid: z.number().min(17, "Enter Your Nation ID"),
  phone: z.number().min(17, "Enter Your Phone Number"),
  email: z.email({ message: "Invalid email address provided." }),
  dictrict: z.string().min(2, "Enter your District"),
  updazilla: z.string().min(2, "Enter your Upazilla"),
  thana: z.string().min(2, "Enter your Thana"),
  postalCode: z.number().min(4, "Enter your Postal Code"),
});
type UserSettingsValues = z.infer<typeof userSettingsSchema>;
const userSettingsFields: FormField<UserSettingsValues>[] = [
  {
    name: "image",
    label: "Full Name",
    type: "file",
    layout: { colSpan: { sm: 1, md: 2, lg: 4 } },
  },
  {
    name: "fullName",
    label: "Full Name",
    type: "text",
    layout: { colSpan: { sm: 1, md: 2, lg: 1 } },
  },
  {
    name: "jobTitle",
    label: "Job Title",
    type: "text",
    layout: { colSpan: { sm: 1, md: 2, lg: 1 } },
  },
  {
    name: "nid",
    label: "NID",
    type: "number",
    layout: { colSpan: { sm: 1, md: 2, lg: 1 } },
  },
  {
    name: "gender",
    label: "Gender",
    type: "select",
    options: ["male", "female"].map((item) => ({
      label: item,
      value: item,
    })),
    layout: { colSpan: { sm: 1, md: 2, lg: 1 } },
  },
  {
    name: "email",
    label: "Email",
    type: "text",
    layout: { colSpan: { sm: 1, md: 2, lg: 1 } },
  },
  {
    name: "phone",
    label: "Phone",
    type: "number",
    layout: { colSpan: { sm: 1, md: 2, lg: 2 } },
  },
  {
    name: "dictrict",
    label: "District",
    type: "text",
    layout: { colSpan: { sm: 1, md: 1 } },
  },
  {
    name: "updazilla",
    label: "Upazilla",
    type: "text",
    layout: { colSpan: { sm: 1, md: 1 } },
  },
  {
    name: "thana",
    label: "Thana",
    type: "text",
    layout: { colSpan: { sm: 1, md: 1 } },
  },
  {
    name: "postalCode",
    label: "Postal Code",
    type: "number",
    layout: { colSpan: { sm: 1, md: 4 } },
  },
];
const ContactInfo = () => {
  const handleUpdateUserSettings = (data: any) => {
    alert(`Data saved:\n` + JSON.stringify(data, null, 2));
  };
  return (
    <div>
      <DynamicForm
        schema={userSettingsSchema}
        grid={{
          columns: { sm: 1, md: 2, lg: 4 },
          gap: { x: 6, y: 6 },
        }}
        fields={userSettingsFields}
        onSubmit={(data) => handleUpdateUserSettings(data)}
      />
    </div>
  );
};

export default ContactInfo;
