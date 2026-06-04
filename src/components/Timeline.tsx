import { useEffect, useRef } from 'react';

interface TimelineItem {
  week: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

export default function Timeline({ items }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.2 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  return (
    <div ref={containerRef} className="relative py-8">
      {/* Center line */}
      <div className="timeline-line" />

      <div className="space-y-12">
        {items.map((item, index) => {
          const isLeft = index % 2 === 0;

          return (
            <div
              key={index}
              ref={(el) => { itemRefs.current[index] = el; }}
              className="reveal relative"
            >
              {/* Desktop: alternating layout */}
              <div className={`hidden md:flex items-center ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}>
                {/* Content side */}
                <div className={`w-[calc(50%-24px)] ${isLeft ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <div className="glass-card p-5 inline-block text-left">
                    <span className="text-xs font-semibold text-[var(--color-accent-gold)] uppercase tracking-wider">
                      {item.week}
                    </span>
                    <h4 className="text-base font-semibold text-[var(--color-text-primary)] mt-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[var(--color-text-secondary)] mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="w-12 flex-shrink-0 flex justify-center">
                  <div className="w-3 h-3 rounded-full bg-[var(--color-accent-purple)] border-2 border-[var(--color-bg-primary)] shadow-[0_0_10px_rgba(124,111,170,0.5)]" />
                </div>

                {/* Empty side */}
                <div className="w-[calc(50%-24px)]" />
              </div>

              {/* Mobile: single column */}
              <div className="md:hidden flex items-start gap-4 pl-5">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-3 h-3 rounded-full bg-[var(--color-accent-purple)] border-2 border-[var(--color-bg-primary)] shadow-[0_0_10px_rgba(124,111,170,0.5)]" />
                </div>
                <div className="glass-card p-5 flex-1">
                  <span className="text-xs font-semibold text-[var(--color-accent-gold)] uppercase tracking-wider">
                    {item.week}
                  </span>
                  <h4 className="text-base font-semibold text-[var(--color-text-primary)] mt-1">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
