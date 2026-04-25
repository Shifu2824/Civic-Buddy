import { ReactNode } from 'react';

interface InfoCardProps {
  title: string;
  content: ReactNode;
  icon?: ReactNode;
}

export function InfoCard({ title, content, icon }: InfoCardProps) {
  return (
    <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-soft transition-all duration-300">
      <div className="flex items-start gap-4">
        {icon && (
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary flex-shrink-0">
            {icon}
          </div>
        )}
        <div>
          <h3 className="font-semibold text-lg text-gray-900 mb-2">{title}</h3>
          <div className="text-gray-600 text-sm leading-relaxed">
            {content}
          </div>
        </div>
      </div>
    </div>
  );
}
