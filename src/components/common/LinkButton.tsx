import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface LinkButtonProps {
  to: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}

const variants = {
  primary: 'bg-[#FF3A2F] text-white hover:bg-[#E02A20]',
  secondary: 'bg-[#0A0E17] border border-gray-700 text-white hover:border-[#FF3A2F]',
};

const LinkButton = ({ to, children, variant = 'primary' }: LinkButtonProps) => (
  <Link
    to={to}
    className={`inline-block px-4 py-2 rounded-md text-sm font-medium text-center transition-colors whitespace-nowrap ${variants[variant]}`}
  >
    {children}
  </Link>
);

export default LinkButton;
