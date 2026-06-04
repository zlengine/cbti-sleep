import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  title?: string;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function GlassCard({ title, children, icon, className, onClick }: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass-card p-6 group',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {(icon || title) && (
        <div className="flex items-center gap-3 mb-4">
          {icon && (
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[var(--color-accent-purple)]/15 flex items-center justify-center text-[var(--color-accent-purple)] group-hover:bg-[var(--color-accent-purple)]/25 transition-colors">
              {icon}
            </div>
          )}
          {title && (
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
              {title}
            </h3>
          )}
        </div>
      )}
      <div className="text-[var(--color-text-secondary)] leading-relaxed">
        {children}
      </div>
    </div>
  );
}
