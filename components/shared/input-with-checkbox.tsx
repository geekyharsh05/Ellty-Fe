'use client';

import { useState } from 'react';

interface InputWithCheckboxProps {
  value?: string;
  checked?: boolean;
  onChange?: (value: string) => void;
  onCheckedChange?: (checked: boolean) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export default function InputWithCheckbox({
  value: controlledValue,
  checked: controlledChecked = false,
  onChange,
  onCheckedChange,
  placeholder = 'All pages',
  disabled = false,
  className = '',
}: InputWithCheckboxProps) {
  const [internalChecked, setInternalChecked] = useState(controlledChecked);
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const checked = controlledChecked !== undefined ? controlledChecked : internalChecked;

  const handleClick = () => {
    if (disabled) return;
    const newChecked = !checked;
    if (controlledChecked === undefined) {
      setInternalChecked(newChecked);
    }
    onCheckedChange?.(newChecked);
  };

  const getCheckboxStyles = () => {
    if (disabled) {
      return 'bg-gray-200 border-gray-300';
    }

    if (checked && isHovered) {
      return 'border-[#5087F8]';
    }

    if (checked) {
      return 'border-[#2469F6]';
    }

    if (isHovered) {
      return 'bg-checkbox-item-hover border-[#BDBDBD]';
    }

    return 'bg-white border-gray-300';
  };

  const getCheckboxBackground = () => {
    if (disabled) return '#E5E7EB';
    if (checked && isHovered) return '#5087F8';
    if (checked) return '#2469F6';

    return '#FFFFFF';
  };

  const getCheckmarkStroke = () => {
    if (disabled) return 'transparent';
    if (checked) return '#FFFFFF';
    if (isHovered) return '#E3E3E3';
    return 'transparent';
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className={`relative flex items-center justify-between w-full bg-white rounded-lg px-6 py-4 transition-all duration-200 text-left focus:outline-none focus-visible:ring focus-visible:ring-[#CBD2E0] focus-visible:ring-offset-2 ${
        disabled ? 'cursor-not-allowed' : 'cursor-pointer'
      } ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseDown={() => setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
    >
      <span className={`text-gray-900 ${disabled ? 'text-gray-400' : ''}`}>
        {controlledValue || placeholder}
      </span>
      
      <div
        className={`
          w-[23px] h-[23px] rounded-md border transition-all duration-200 
          flex items-center justify-center shrink-0 ring-[#CBD2E0]
          ${getCheckboxStyles()}
        `}
        style={{ 
          backgroundColor: getCheckboxBackground(),
          boxShadow: isActive ? '0 0 0 4px rgba(203, 210, 224, 0.4)' : 'none'
        }}
      >
        <svg
          width="14"
          height="11"
          viewBox="0 0 17 13"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-all duration-200"
        >
          <path
            d="M0.500008 6.572L6.0488 11.5072C6.06926 11.5254 6.10056 11.5237 6.11899 11.5035L16.14 0.5"
            stroke={getCheckmarkStroke()}
            strokeLinecap="round"
          />
        </svg>
      </div>
    </button>
  );
}
