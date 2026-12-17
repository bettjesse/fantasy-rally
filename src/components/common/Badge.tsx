import type { ReactNode } from 'react';

export type BadgeVariant = 'green' | 'red' | 'yellow' | 'gray' | 'accent';

const variantClasses: Record<BadgeVariant, string> = {
  green: 'bg-green-500/15 text-green-400 border-green-500/40',
  red: 'bg-red-500/15 text-red-400 border-red-500/40',
  yellow: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/40',
  gray: 'bg-gray-500/15 text-gray-300 border-gray-500/40',
  accent: 'bg-[#FF3A2F] text-white border-[#FF3A2F]',
};

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  title?: string;
}

const Badge = ({ children, variant = 'gray', title }: BadgeProps) => (
  <span
    title={title}
    className={`inline-block border text-xs font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${variantClasses[variant]}`}
  >
    {children}
  </span>
);



export default Badge;
