import type { FormEvent, ReactNode } from 'react';
import { Button } from '../button/Button';
import './Form.css';

interface FormProps {
  onSubmit: (e: FormEvent) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
  submitText?: string;
  cancelText?: string;
  children: ReactNode;
  error?: string | null;
}

export const Form = ({
  onSubmit,
  onCancel,
  isSubmitting = false,
  submitText = 'Guardar',
  cancelText = 'Cancelar',
  children,
  error,
}: FormProps) => {
  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="form-container">
        {children}

        {error && (
          <div className="form-error">
            {error}
          </div>
        )}

        <div className="form-actions">
          <Button type="button" variant="outline-danger" onClick={onCancel} disabled={isSubmitting}>
            {cancelText}
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Guardando...' : submitText}
          </Button>
        </div>
      </div>
    </form>
  );
};
