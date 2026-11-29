import type { ReactNode } from 'react';

interface CardProps {
  title?: ReactNode;
  children: ReactNode;
  className?: string;
}

const Card = ({ title, children, className = '' }: CardProps) => (
  <section className={`bg-[#1A1A1A] rounded-lg p-6 border border-gray-800 ${className}`}>
    {title && <h2 className="text-xl font-bold text-white mb-4">{title}</h2>}
    {children}
  </section>
);

export default Card;
