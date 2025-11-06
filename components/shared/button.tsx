import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export default function Button({ 
  children, 
  onClick, 
  disabled = false, 
  variant = 'primary',
  className = ''
}: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-md font-medium text-base transition-all duration-200 focus:outline-none';
  
  const variantStyles = {
    primary: 'bg-btn-default text-gray-800 hover:bg-btn-hover active:bg-btn-active disabled:bg-gray-300 disabled:text-gray-500',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${className} ${
        disabled ? 'cursor-not-allowed' : 'cursor-pointer'
      }`}
    >
      {children}
    </button>
  );
}