import { forwardRef } from 'react';
import './Textarea.css';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, id, className = '', ...props }, ref) => {
    const textareaId = id || label.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className={`textarea-group ${className}`}>
        <label htmlFor={textareaId} className="textarea-label">
          {label}
          {props.required && <span className="textarea-required">*</span>}
        </label>
        <textarea
          ref={ref}
          id={textareaId}
          className={`textarea-field ${error ? 'textarea-error' : ''}`}
          {...props}
        />
        {error && <span className="textarea-error-message">{error}</span>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
