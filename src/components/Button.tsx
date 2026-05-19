import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
}

export default function Button({
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: ButtonProps) {
  const variants = {
    primary: 'bg-lego-red hover:bg-red-700 text-white shadow-md shadow-red-500/30',
    secondary: 'bg-lego-blue hover:bg-blue-800 text-white shadow-md shadow-blue-500/30',
    danger: 'bg-gray-200 hover:bg-gray-300 text-gray-700',
    success: 'bg-lego-green hover:bg-green-700 text-white shadow-md shadow-green-500/30'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg'
  };

  return (
    <button
      className={cn(
        'rounded-xl font-bold transition-all duration-200 transform active:scale-95',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
