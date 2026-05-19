import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export default function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        'w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-lego-yellow focus:ring-4 focus:ring-yellow-100 outline-none transition-all font-medium resize-vertical min-h-[120px]',
        className
      )}
      {...props}
    />
  );
}
