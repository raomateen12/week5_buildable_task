import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  className = '',
  ...props
}) => {
  const baseClasses = "px-4 py-2 rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2";
  
  const variantClasses = {
    primary: "bg-navy-accent text-white hover:bg-navy-accent/80 focus:ring-navy-accent/20",
    secondary: "bg-off-white/20 text-off-white border border-off-white/30 hover:bg-off-white/30 focus:ring-off-white/20"
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
