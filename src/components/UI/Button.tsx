import React from 'react';
import { Link } from 'react-router-dom';
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}
const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  className = '',
  type = 'button'
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors rounded-md';
  const variantStyles = {
    primary: 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm',
    secondary: 'bg-neutral-800 hover:bg-neutral-900 text-white shadow-sm',
    outline: 'border border-neutral-300 hover:border-neutral-400 bg-white text-neutral-800 hover:bg-neutral-50'
  };
  const sizeStyles = {
    sm: 'text-sm px-3 py-1.5',
    md: 'text-base px-4 py-2',
    lg: 'text-lg px-6 py-3'
  };
  const styles = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;
  if (to) {
    return <Link to={to} className={styles}>
        {children}
      </Link>;
  }
  if (href) {
    return <a href={href} className={styles} target="_blank" rel="noopener noreferrer">
        {children}
      </a>;
  }
  return <button type={type} className={styles} onClick={onClick}>
      {children}
    </button>;
};
export default Button;