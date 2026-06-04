import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AccordionProps {
  title: string;
  children: ReactNode;
  icon?: ReactNode;
  defaultOpen?: boolean;
  stepNumber?: number;
}

export default function Accordion({ title, children, icon, defaultOpen = false, stepNumber }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="glass-card overflow-hidden">
      <button
        className="w-full flex items-center gap-3 p-5 text-left hover:bg-[rgba(255,255,255,0.03)] transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        {stepNumber != null && (
          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--color-accent-purple)]/20 text-[var(--color-accent-gold)] text-sm font-bold flex items-center justify-center">
            {stepNumber}
          </span>
        )}
        {icon && (
          <div className="flex-shrink-0 text-[var(--color-accent-purple)]">
            {icon}
          </div>
        )}
        <span className="flex-1 font-semibold text-[var(--color-text-primary)]">
          {title}
        </span>
        <ChevronDown
          className={cn(
            'w-5 h-5 text-[var(--color-text-secondary)] transition-transform duration-300',
            isOpen && 'rotate-180'
          )}
        />
      </button>

      <div className={cn('accordion-content', isOpen && 'open')}>
        <div className="px-5 pb-5 text-[var(--color-text-secondary)] leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}
