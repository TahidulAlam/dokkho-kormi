"use client";

import { useEffect, useRef, useState, useCallback, useMemo, memo } from "react";

// Memoized ChevronDown icon to prevent unnecessary re-renders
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

// Types for better type safety
export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface DropdownProps {
  options?: DropdownOption[] | string[];
  value?: string | null;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  searchable?: boolean;
  emptyMessage?: string;
  buttonWidth?: string; // Width of the trigger button
  optionWidth?: string; // Width of the dropdown menu
  onChange?: (value: string | null) => void;
  onFocus?: () => void;
  onBlur?: () => void;
}

// Default options if none provided
const defaultOptions = [
  { value: "web-dev", label: "Web Development" },
  { value: "ai-ml", label: "AI & ML" },
  { value: "cybersecurity", label: "Cybersecurity" },
  { value: "cloud", label: "Cloud Computing" },
];

const Dropdown = ({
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
}: DropdownProps) => {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Normalize options to always be in DropdownOption format
  const normalizedOptions = useMemo((): DropdownOption[] => {
    return options.map((option) =>
      typeof option === "string" ? { value: option, label: option } : option
    );
  }, [options]);

  // Find the selected option based on value
  const selectedOption = useMemo(() => {
    return normalizedOptions.find((option) => option.value === value) || null;
  }, [normalizedOptions, value]);

  // Filter options based on search term if searchable
  const filteredOptions = useMemo(() => {
    if (!searchable || !searchTerm) return normalizedOptions;
    return normalizedOptions.filter((option) =>
      option.label.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [normalizedOptions, searchable, searchTerm]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setIsVisible(false);
        setSearchTerm("");
        onBlur?.();
      }
    };

    if (isVisible) {
      document.addEventListener("click", handleOutsideClick);
      if (searchable && searchInputRef.current) {
        searchInputRef.current.focus();
      }
    } else {
      document.removeEventListener("click", handleOutsideClick);
    }

    return () => document.removeEventListener("click", handleOutsideClick);
  }, [isVisible, searchable, onBlur]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isVisible) return;

      const focusableElements = dropdownRef.current?.querySelectorAll(
        "button, input"
      ) as NodeListOf<HTMLElement>;

      if (!focusableElements || focusableElements.length === 0) return;

      const focusedElement = document.activeElement as HTMLElement;
      const focusedIndex =
        Array.from(focusableElements).indexOf(focusedElement);

      switch (event.key) {
        case "Escape":
          setIsVisible(false);
          setSearchTerm("");
          break;
        case "ArrowDown":
          event.preventDefault();
          if (focusedIndex < focusableElements.length - 1) {
            focusableElements[focusedIndex + 1].focus();
          }
          break;
        case "ArrowUp":
          event.preventDefault();
          if (focusedIndex > 0) {
            focusableElements[focusedIndex - 1].focus();
          }
          break;
        case "Tab":
          setIsVisible(false);
          setSearchTerm("");
          break;
      }
    };

    if (isVisible) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isVisible]);

  const toggleDropdown = useCallback(() => {
    if (disabled) return;

    const newVisibility = !isVisible;
    setIsVisible(newVisibility);

    if (newVisibility) {
      onFocus?.();
    } else {
      setSearchTerm("");
      onBlur?.();
    }
  }, [disabled, isVisible, onFocus, onBlur]);

  const handleOptionClick = useCallback(
    (option: DropdownOption) => {
      if (option.disabled) return;

      onChange?.(option.value);
      setIsVisible(false);
      setSearchTerm("");
    },
    [onChange]
  );

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchTerm(e.target.value);
    },
    []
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
    <div ref={dropdownRef} className={`relative ${className}`}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={toggleDropdown}
        className={`inline-flex ${buttonWidth} justify-center items-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 outline-none transition-colors duration-200 hover:border-gray-400
    ${disabled ? "cursor-not-allowed bg-gray-100 text-gray-400" : ""}
    ${!normalizedOptions.length ? "cursor-not-allowed text-gray-400" : ""}
  `}
      >
        <span className="truncate text-center">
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
            className={`transform transition-transform duration-200 ${
              isVisible ? "rotate-180" : ""
            }`}
          >
            <ChevronDown size={16} />
          </span>
        </div>
      </button>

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
                onChange={handleSearchChange}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-center focus:outline-none focus:ring-0"
              />
            </div>
          )}

          <ul className="max-h-60 overflow-y-auto py-1">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <li key={option.value}>
                  <button
                    role="option"
                    aria-selected={value === option.value}
                    disabled={option.disabled}
                    onClick={() => handleOptionClick(option)}
                    className={`w-full cursor-pointer px-4 py-2 text-center text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 focus:bg-blue-100 focus:text-blue-700 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400 ${
                      value === option.value ? "bg-blue-50 text-blue-600" : ""
                    }`}
                  >
                    {option.label}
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

export default memo(Dropdown);
