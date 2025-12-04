import React from 'react';

interface ButtonProps {
children: React.ReactNode;
variant?: 'primary' | 'outline' | 'secondary';
size?: 'sm' | 'md' | 'lg';
fullWidth?: boolean;
onClick?: () => void;
disabled?: boolean;
type?: 'button' | 'submit' | 'reset';
className?: string;
}

const Button: React.FC<ButtonProps> = ({
children,
variant = 'primary',
size = 'md',
fullWidth = false,
onClick,
disabled = false,
type = 'button',
className = '',
}) => {
const baseClasses = 'rounded-full font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';

const variantClasses = {
  primary: 'bg-white text-blue-900 hover:bg-gray-200 focus:ring-white',
  outline: 'border-2 border-white text-white hover:bg-white/10 focus:ring-white',
  secondary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
};

const sizeClasses = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const widthClass = fullWidth ? 'w-full' : '';
const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer';

return (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={`
      ${baseClasses}
      ${variantClasses[variant]}
      ${sizeClasses[size]}
      ${widthClass}
      ${disabledClass}
      ${className}
    `}
  >
    {children}
  </button>
);
};

export default Button;