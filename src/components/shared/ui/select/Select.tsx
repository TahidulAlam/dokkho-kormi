/* eslint-disable jsx-a11y/role-has-required-aria-props */
// "use client";

// import { useEffect, useRef, useState, useCallback, useMemo, memo } from "react";

// // Memoized ChevronDown icon to prevent unnecessary re-renders
// const ChevronDown = memo(
//   ({ size = 20, className = "" }: { size?: number; className?: string }) => (
//     <svg
//       width={size}
//       height={size}
//       viewBox="0 0 20 20"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       aria-hidden="true"
//       className={className}
//     >
//       <path
//         d="M5 7.5L10 12.5L15 7.5"
//         stroke="currentColor"
//         strokeWidth="1.5"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//     </svg>
//   )
// );
// ChevronDown.displayName = "ChevronDown";

// // Types for better type safety
// export interface SelectOption {
//   value: string;
//   label: string;
//   disabled?: boolean;
// }

// export interface SelectProps {
//   options?: SelectOption[] | string[];
//   value?: string | null;
//   placeholder?: string;
//   className?: string;
//   disabled?: boolean;
//   searchable?: boolean;
//   emptyMessage?: string;
//   buttonWidth?: string; // Width of the trigger button
//   optionWidth?: string; // Width of the Select menu
//   onChange?: (value: string | null) => void;
//   onFocus?: () => void;
//   onBlur?: () => void;
// }

// // Default options if none provided
// const defaultOptions = [
//   { value: "web-dev", label: "Web Development" },
//   { value: "ai-ml", label: "AI & ML" },
//   { value: "cybersecurity", label: "Cybersecurity" },
//   { value: "cloud", label: "Cloud Computing" },
// ];

// const Select = ({
//   options = defaultOptions,
//   value = null,
//   placeholder = "Select an option",
//   className = "",
//   disabled = false,
//   searchable = false,
//   emptyMessage = "No options available",
//   buttonWidth = "w-64",
//   optionWidth = "w-64",
//   onChange,
//   onFocus,
//   onBlur,
// }: SelectProps) => {
//   const [isVisible, setIsVisible] = useState<boolean>(false);
//   const [searchTerm, setSearchTerm] = useState<string>("");
//   const SelectRef = useRef<HTMLDivElement>(null);
//   const searchInputRef = useRef<HTMLInputElement>(null);

//   // Normalize options to always be in SelectOption format
//   const normalizedOptions = useMemo((): SelectOption[] => {
//     return options.map((option) =>
//       typeof option === "string" ? { value: option, label: option } : option
//     );
//   }, [options]);

//   // Find the selected option based on value
//   const selectedOption = useMemo(() => {
//     return normalizedOptions.find((option) => option.value === value) || null;
//   }, [normalizedOptions, value]);

//   // Filter options based on search term if searchable
//   const filteredOptions = useMemo(() => {
//     if (!searchable || !searchTerm) return normalizedOptions;
//     return normalizedOptions.filter((option) =>
//       option.label.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   }, [normalizedOptions, searchable, searchTerm]);

//   // Close Select on outside click
//   useEffect(() => {
//     const handleOutsideClick = (event: MouseEvent) => {
//       if (!SelectRef.current?.contains(event.target as Node)) {
//         setIsVisible(false);
//         setSearchTerm("");
//         onBlur?.();
//       }
//     };

//     if (isVisible) {
//       document.addEventListener("click", handleOutsideClick);
//       if (searchable && searchInputRef.current) {
//         searchInputRef.current.focus();
//       }
//     } else {
//       document.removeEventListener("click", handleOutsideClick);
//     }

//     return () => document.removeEventListener("click", handleOutsideClick);
//   }, [isVisible, searchable, onBlur]);

//   // Keyboard navigation
//   useEffect(() => {
//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (!isVisible) return;

//       const focusableElements = SelectRef.current?.querySelectorAll(
//         "button, input"
//       ) as NodeListOf<HTMLElement>;

//       if (!focusableElements || focusableElements.length === 0) return;

//       const focusedElement = document.activeElement as HTMLElement;
//       const focusedIndex =
//         Array.from(focusableElements).indexOf(focusedElement);

//       switch (event.key) {
//         case "Escape":
//           setIsVisible(false);
//           setSearchTerm("");
//           break;
//         case "ArrowDown":
//           event.preventDefault();
//           if (focusedIndex < focusableElements.length - 1) {
//             focusableElements[focusedIndex + 1].focus();
//           }
//           break;
//         case "ArrowUp":
//           event.preventDefault();
//           if (focusedIndex > 0) {
//             focusableElements[focusedIndex - 1].focus();
//           }
//           break;
//         case "Tab":
//           setIsVisible(false);
//           setSearchTerm("");
//           break;
//       }
//     };

//     if (isVisible) {
//       document.addEventListener("keydown", handleKeyDown);
//     }

//     return () => document.removeEventListener("keydown", handleKeyDown);
//   }, [isVisible]);

//   const toggleSelect = useCallback(() => {
//     if (disabled) return;

//     const newVisibility = !isVisible;
//     setIsVisible(newVisibility);

//     if (newVisibility) {
//       onFocus?.();
//     } else {
//       setSearchTerm("");
//       onBlur?.();
//     }
//   }, [disabled, isVisible, onFocus, onBlur]);

//   const handleOptionClick = useCallback(
//     (option: SelectOption) => {
//       if (option.disabled) return;

//       onChange?.(option.value);
//       setIsVisible(false);
//       setSearchTerm("");
//     },
//     [onChange]
//   );

//   const handleSearchChange = useCallback(
//     (e: React.ChangeEvent<HTMLInputElement>) => {
//       setSearchTerm(e.target.value);
//     },
//     []
//   );

//   const handleClearSelection = useCallback(
//     (e: React.MouseEvent) => {
//       e.stopPropagation();
//       onChange?.(null);
//       setSearchTerm("");
//     },
//     [onChange]
//   );

//   return (
//     <div ref={SelectRef} className={`relative ${className}`}>
//       {/* Trigger Button */}
//       <button
//         type="button"
//         onClick={toggleSelect}
//         className={`inline-flex ${buttonWidth} justify-center items-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 outline-none transition-colors duration-200 hover:border-gray-400
//     ${disabled ? "cursor-not-allowed bg-gray-100 text-gray-400" : ""}
//     ${!normalizedOptions.length ? "cursor-not-allowed text-gray-400" : ""}
//   `}
//       >
//         <span className="truncate text-center">
//           {selectedOption ? selectedOption.label : placeholder}
//         </span>

//         <div className="flex items-center gap-1">
//           {selectedOption && (
//             <button
//               type="button"
//               onClick={handleClearSelection}
//               className="rounded-full p-1 hover:bg-gray-100"
//               aria-label="Clear selection"
//             >
//               ×
//             </button>
//           )}
//           <span
//             className={`transform transition-transform duration-200 ${
//               isVisible ? "rotate-180" : ""
//             }`}
//           >
//             <ChevronDown size={16} />
//           </span>
//         </div>
//       </button>

//       {isVisible && (
//         <div
//           role="listbox"
//           className={`absolute z-10 mt-1 left-1/2 -translate-x-1/2 ${optionWidth} rounded-lg border border-gray-200 bg-white shadow-lg`}
//         >
//           {searchable && (
//             <div className="sticky top-0 border-b border-gray-200 bg-white p-2">
//               <input
//                 ref={searchInputRef}
//                 type="text"
//                 placeholder="Search..."
//                 value={searchTerm}
//                 onChange={handleSearchChange}
//                 className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-center focus:outline-none focus:ring-0"
//               />
//             </div>
//           )}

//           <ul className="max-h-60 overflow-y-auto py-1">
//             {filteredOptions.length > 0 ? (
//               filteredOptions.map((option) => (
//                 <li key={option.value}>
//                   <button
//                     role="option"
//                     aria-selected={value === option.value}
//                     disabled={option.disabled}
//                     onClick={() => handleOptionClick(option)}
//                     className={`w-full cursor-pointer px-4 py-2 text-center text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 focus:bg-blue-100 focus:text-blue-700 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400 ${
//                       value === option.value ? "bg-blue-50 text-blue-600" : ""
//                     }`}
//                   >
//                     {option.label}
//                   </button>
//                 </li>
//               ))
//             ) : (
//               <li className="px-4 py-2 text-center text-sm text-gray-500">
//                 {emptyMessage}
//               </li>
//             )}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// };

// export default memo(Select);
"use client";

import { useEffect, useRef, useState, useCallback, useMemo, memo } from "react";

// Chevron Icon
const ChevronDown = memo(
  ({ size = 20, className = "" }: { size?: number; className?: string }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 7.5L10 12.5L15 7.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
);
ChevronDown.displayName = "ChevronDown";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  options?: SelectOption[] | string[];
  value?: string | null;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  searchable?: boolean;
  emptyMessage?: string;
  buttonWidth?: string;
  optionWidth?: string;
  onChange?: (value: string | null) => void;
  onFocus?: () => void;
  onBlur?: () => void;
}

// Default options
const defaultOptions: SelectOption[] = [
  { value: "web-dev", label: "Web Development" },
  { value: "ai-ml", label: "AI & ML" },
  { value: "cybersecurity", label: "Cybersecurity" },
  { value: "cloud", label: "Cloud Computing" },
];

const Select = ({
  options = defaultOptions,
  value = null,
  placeholder = "Select an option",
  className = "",
  disabled = false,
  searchable = false,
  emptyMessage = "No options available",
  buttonWidth = "w-64",
  optionWidth = "w-64",
  onChange,
  onFocus,
  onBlur,
}: SelectProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const selectRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Normalize options
  const normalizedOptions = useMemo<SelectOption[]>(() => {
    return options.map((opt) =>
      typeof opt === "string" ? { value: opt, label: opt } : opt
    );
  }, [options]);

  // Selected option
  const selectedOption = useMemo(
    () => normalizedOptions.find((opt) => opt.value === value) || null,
    [normalizedOptions, value]
  );

  // Filter options
  const filteredOptions = useMemo(() => {
    if (!searchable || !searchTerm) return normalizedOptions;
    return normalizedOptions.filter((opt) =>
      opt.label.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [normalizedOptions, searchable, searchTerm]);

  // Outside click handler
  useEffect(() => {
    if (!isVisible) return;

    const handleOutsideClick = (e: MouseEvent) => {
      if (!selectRef.current?.contains(e.target as Node)) {
        setIsVisible(false);
        setSearchTerm("");
        onBlur?.();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isVisible, onBlur]);

  // Keyboard navigation
  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsVisible(false);
        setSearchTerm("");
      }
      if (e.key === "Enter") {
        const firstOption = filteredOptions[0];
        if (firstOption && !firstOption.disabled) {
          onChange?.(firstOption.value);
          setIsVisible(false);
          setSearchTerm("");
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isVisible, filteredOptions, onChange]);

  const toggleSelect = useCallback(() => {
    if (disabled || !normalizedOptions.length) return;
    setIsVisible((prev) => {
      const newState = !prev;
      if (newState) onFocus?.();
      else onBlur?.();
      return newState;
    });
  }, [disabled, normalizedOptions.length, onFocus, onBlur]);

  const handleOptionClick = useCallback(
    (opt: SelectOption) => {
      if (opt.disabled) return;
      onChange?.(opt.value);
      setIsVisible(false);
      setSearchTerm("");
    },
    [onChange]
  );

  const handleClearSelection = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onChange?.(null);
      setSearchTerm("");
    },
    [onChange]
  );

  return (
    <div ref={selectRef} className={`relative ${className}`}>
      {/* Trigger */}
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isVisible}
        onClick={toggleSelect}
        className={`inline-flex ${buttonWidth} justify-between items-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:border-gray-400
          ${disabled ? "cursor-not-allowed bg-gray-100 text-gray-400" : ""}
        `}
      >
        <span className="truncate">
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        <div className="flex items-center gap-1">
          {selectedOption && (
            <button
              type="button"
              onClick={handleClearSelection}
              className="rounded-full p-1 hover:bg-gray-100"
              aria-label="Clear selection"
            >
              ×
            </button>
          )}
          <span
            className={`transition-transform duration-200 ${
              isVisible ? "rotate-180" : ""
            }`}
          >
            <ChevronDown size={16} />
          </span>
        </div>
      </button>

      {/* Dropdown */}
      {isVisible && (
        <div
          role="listbox"
          className={`absolute z-10 mt-1 left-1/2 -translate-x-1/2 ${optionWidth} rounded-lg border border-gray-200 bg-white shadow-lg`}
        >
          {searchable && (
            <div className="sticky top-0 border-b border-gray-200 bg-white p-2">
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-center focus:outline-none"
              />
            </div>
          )}

          <ul className="max-h-60 overflow-y-auto py-1">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => (
                <li key={opt.value}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={value === opt.value}
                    disabled={opt.disabled}
                    onClick={() => handleOptionClick(opt)}
                    className={`w-full px-4 py-2 text-sm text-center text-gray-700 hover:bg-blue-50 hover:text-blue-600 focus:bg-blue-100 focus:text-blue-700 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400
                      ${value === opt.value ? "bg-blue-50 text-blue-600" : ""}
                    `}
                  >
                    {opt.label}
                  </button>
                </li>
              ))
            ) : (
              <li className="px-4 py-2 text-center text-sm text-gray-500">
                {emptyMessage}
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default memo(Select);
