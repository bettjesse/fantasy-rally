import type { ReactNode } from 'react';

interface PageContainerProps {
  title: string;
  subtitle?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  // Use more of the screen on large monitors
  wide?: boolean;
}

const PageContainer = ({ title, subtitle, actions, children, wide }: PageContainerProps) => (
  <div className="min-h-screen bg-[#0A0E17] py-10 px-4 sm:px-6">
    <div className={`${wide ? 'max-w-[1600px]' : 'max-w-7xl'} mx-auto`}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{title}</h1>
          {subtitle && <div className="text-gray-400">{subtitle}</div>}
        </div>
        {actions}
      </div>
      {children}
    </div>
  </div>
);

export default PageContainer;
