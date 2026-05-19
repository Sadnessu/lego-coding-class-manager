import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export default function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-lego-yellow focus:ring-4 focus:ring-yellow-100 outline-none transition-all font-medium',
        className
      )}
      {...props}
    />
  );
}
