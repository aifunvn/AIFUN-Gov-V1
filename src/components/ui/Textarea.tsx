import { forwardRef } from 'react';
import type { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({ label, className = '', ...rest }, ref) => {
  return (
    <label className="block mb-4">
      {label && <span className="block text-sm font-medium text-gray-700 mb-1">{label}</span>}
      <textarea
        ref={ref}
        className={`w-full text-base rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 ${className}`}
        {...rest}
      />
    </label>
  );
});

Textarea.displayName = 'Textarea';
export default Textarea;
