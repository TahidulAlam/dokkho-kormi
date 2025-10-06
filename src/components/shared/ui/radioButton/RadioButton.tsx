// import { BaseComponentProps } from "@/types/type";
// import React from "react";

// interface RadioButtonProps extends BaseComponentProps {
//   name: string;
//   value: string;
//   checked: boolean;
//   onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
//   disabled?: boolean;
// }

// const RadioButton: React.FC<RadioButtonProps> = ({
//   name,
//   value,
//   checked,
//   onChange,
//   children,
//   className = "",
//   disabled = false,
// }) => (
//   <label
//     className={`flex items-center cursor-pointer gap-2 ${
//       disabled ? "opacity-50 cursor-not-allowed" : ""
//     } ${className}`}
//   >
//     {/* Hidden native radio input */}
//     <input
//       type="radio"
//       name={name}
//       value={value}
//       checked={checked}
//       onChange={onChange}
//       disabled={disabled}
//       className="hidden peer"
//     />

//     {/* Custom outer circle */}
//     <span
//       className={`
//         relative w-5 h-5 rounded-full border-2 border-secondary
//         flex items-center justify-center transition
//         peer-checked:border-secondary peer-checked:bg-secondary
//       `}
//     >
//       {/* Inner dot - only visible when checked */}
//       <span
//         className={`
//           w-2 h-2 rounded-full bg-red-800
//           peer-checked:bg-red-700 z-10
//           peer-checked:scale-100 scale-0
//           transition-transform duration-200
//           origin-center
//         `}
//       />
//     </span>

//     {/* Label text */}
//     <span className="select-none text-gray-900">{children}</span>
//   </label>
// );

// export default RadioButton;

import React from "react";

interface RadioButtonProps {
  name: string;
  value: string;
  checked: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  children?: React.ReactNode;
  className?: string;
}

const RadioButton: React.FC<RadioButtonProps> = ({
  name,
  value,
  checked,
  onChange,
  children,
  className = "",
  disabled = false,
}) => (
  <label
    className={`flex items-center cursor-pointer gap-2 ${
      disabled ? "opacity-50 cursor-not-allowed" : ""
    } ${className}`}
  >
    {/* Native input */}
    <input
      type="radio"
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
      disabled={disabled}
      className="hidden peer"
    />

    {/* Custom radio with 3 layers */}
    <span className="relative w-5 h-5 flex items-center justify-center">
      {/* Outer green circle */}
      <span
        className={`
          absolute inset-0 rounded-full 
          border-4 transition-colors
          ${checked ? "border-green-700" : "border-gray-400"}
        `}
      />

      {/* Middle white circle */}
      <span
        className={`
          absolute w-4 h-4 rounded-full 
          bg-white transition
        `}
      />

      {/* Inner solid green dot */}
      <span
        className={`
          absolute w-2.5 h-2.5 rounded-full 
          transition-transform duration-200 bg-gray-500
          ${checked ? "bg-green-700 scale-100" : "scale-0 "}
        `}
      />
    </span>

    {/* Label text */}
    <span className="select-none text-gray-900">{children}</span>
  </label>
);

export default RadioButton;
