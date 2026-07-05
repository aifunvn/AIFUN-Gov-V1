import { forwardRef } from 'react';
import type { SelectHTMLAttributes, ReactNode } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  children: ReactNode;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(({ label, className = '', children, ...rest }, ref) => {
  return (
    <label className="block mb-4">
      {label && <span className="block text-sm font-medium text-gray-700 mb-1">{label}</span>}
      <select
        ref={ref}
        className={`w-full text-base rounded-xl border border-gray-300 px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-green-500 ${className}`}
        {...rest}
      >
        {children}
      </select>
    </label>
  );
});

Select.displayName = 'Select';
export default Select;
