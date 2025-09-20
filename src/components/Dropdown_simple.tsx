import React from 'react';

interface DropdownProps {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  className?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({ 
  value, 
  onChange, 
  options, 
  placeholder = "Select option...",
  className = ""
}) => {
  return (
    <div className={`relative ${className}`}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-4 py-3 bg-off-white/20 backdrop-blur-sm text-off-white border border-off-white/30 
                   rounded-lg focus:border-navy-accent focus:outline-none transition-all duration-300 
                   cursor-pointer appearance-none pr-10 min-w-40"
      >
        <option value="" className="bg-navy-blue text-white">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-navy-blue text-white">
            {option.label}
          </option>
        ))}
      </select>
      
      {/* Arrow Icon */}
      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
        <svg className="w-4 h-4 text-off-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
};
