import { cn } from '@/utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'ghost' | 'outline';
}

const variantStyles = {
  default: 'text-muted hover:bg-surface-strong hover:text-strong',
  ghost: 'p-0 text-muted hover:text-strong',
  outline:
    'bg-surface text-muted shadow-[inset_0_0_0_1px_var(--line)] hover:bg-surface-strong hover:text-strong',
};

const Button = ({
  children,
  icon,
  className = '',
  variant = 'default',
  type = 'button',
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center rounded-lg p-2 transition-[color,background-color,transform] duration-200 ease-soft active:scale-95',
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
};

export default Button;
