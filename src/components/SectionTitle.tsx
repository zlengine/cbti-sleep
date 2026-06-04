import { cn } from '@/lib/utils';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  center?: boolean;
  gradient?: boolean;
}

export default function SectionTitle({ title, subtitle, center = true, gradient = false }: SectionTitleProps) {
  return (
    <div className={cn('mb-10', center && 'text-center')}>
      <h2
        className={cn(
          'text-3xl md:text-4xl font-bold',
          gradient ? 'gradient-text' : 'text-[var(--color-text-primary)]'
        )}
      >
        {title}
      </h2>
      {/* Decorative line */}
      <div className={cn('mt-4 flex items-center gap-2', center && 'justify-center')}>
        <div className="w-8 h-[2px] bg-[var(--color-accent-purple)]" />
        <div className="w-2 h-2 rounded-full bg-[var(--color-accent-gold)]" />
        <div className="w-8 h-[2px] bg-[var(--color-accent-purple)]" />
      </div>
      {subtitle && (
        <p className="mt-4 text-[var(--color-text-secondary)] max-w-2xl leading-relaxed mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
