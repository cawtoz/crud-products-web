import './Button.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger' | 'outline-danger';
  children: React.ReactNode;
}

export const Button = ({ 
  variant = 'primary', 
  children, 
  className = '',
  ...props 
}: ButtonProps) => {
  return (
    <button 
      className={`button button-${variant} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
