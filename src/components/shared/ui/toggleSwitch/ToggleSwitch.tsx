// // components/ToggleSwitch.tsx
// import React from "react";

// interface ToggleSwitchProps {
//   isOn: boolean;
//   onToggle: () => void;
// }

// const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ isOn, onToggle }) => {
//   return (
//     <div
//       className="relative w-12 h-6 flex items-center rounded-full cursor-pointer"
//       onClick={onToggle}
//     >
//       {/* Background */}
//       <div
//         className={`absolute inset-0 rounded-full transition-colors duration-300 ${
//           isOn ? "bg-strok" : "bg-gray-300"
//         }`}
//       />

//       {/* Toggle button */}
//       <div
//         className={`absolute w-5 h-5 rounded-full bg-secondary shadow-md transform transition-transform duration-300 ${
//           isOn ? "translate-x-6" : "translate-x-1"
//         }`}
//       />
//     </div>
//   );
// };

// export default ToggleSwitch;
// components/ToggleSwitch.tsx
"use client";
import React from "react";

interface ToggleSwitchProps {
  isOn: boolean;
  onToggle: () => void;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ isOn, onToggle }) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      onClick={onToggle}
      className={`relative w-12 h-7 flex items-center rounded-full transition-colors duration-300 ease-in-out focus:outline-none  ${
        isOn ? "bg-secondary" : "bg-gray-300"
      }`}
    >
      {/* Toggle button */}
      <span
        className={`absolute left-1 inline-block w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300 ease-in-out ${
          isOn ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
};

export default ToggleSwitch;
