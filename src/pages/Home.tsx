import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Bed, Brain, Sparkles, Wind, ChevronDown, TrendingUp, Timer, Shield } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import Timeline from '@/components/Timeline';
import SectionTitle from '@/components/SectionTitle';
import { treatmentModules, timelineData, statisticsData } from '@/data/cbtiData';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const iconMap: Record<string, React.ReactNode> = {
  clock: <Clock size={24} />,
  bed: <Bed size={24} />,
  brain: <Brain size={24} />,
  sparkles: <Sparkles size={24} />,
  wind: <Wind size={24} />,
};

const homeStats = [
  { icon: <TrendingUp size={28} />, value: '70-80%', label: '有效率', desc: 'CBT-I长期有效率可达70-80%' },
  { icon: <Timer size={28} />, value: '30-60分钟', label: '平均延长睡眠时间', desc: '治疗后总睡眠时间平均增加30-60分钟' },
  { icon: <Shield size={28} />, value: '长期有效', label: '不反弹', desc: '治疗效果在治疗结束后仍可持续维持' },
];

export default function Home() {
  useScrollReveal();

  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const timelineItems = timelineData.map((w) => ({
    week: `第${w.week}周`,
    title: w.title,
    description: w.description,
  }));

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        <div className="absolute top-20 right-[15%] w-32 h-32 rounded-full bg-[var(--color-accent-gold)]/20 moon-glow animate-float" />
        <div className="absolute top-24 right-[15%] w-24 h-24 rounded-full bg-[var(--color-accent-gold)]/30" />

        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          CBT-I 失眠认知行为疗法
        </h1>
        <p className="text-lg md:text-xl text-[var(--color-text-secondary)] max-w-2xl mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          国际公认的一线失眠治疗方案 · 无药物副作用 · 长期效果优于安眠药
        </p>
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Link
            to="/treatments"
            className="px-8 py-3 rounded-full bg-[var(--color-accent-purple)] text-white font-semibold hover:bg-[var(--color-accent-purple)]/80 transition-colors"
          >
            了解治疗方案
          </Link>
          <Link
            to="/tools"
            className="px-8 py-3 rounded-full border border-[var(--color-accent-gold)] text-[var(--color-accent-gold)] font-semibold hover:bg-[var(--color-accent-gold)]/10 transition-colors"
          >
            开始自助练习
          </Link>
        </div>
        <div className="absolute bottom-10 animate-pulse-soft">
          <ChevronDown size={28} className="text-[var(--color-text-secondary)]" />
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <div className="reveal">
          <SectionTitle title="核心数据" subtitle="CBT-I 经过大量临床研究验证，疗效显著且持久" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {homeStats.map((s, i) => (
            <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.15}s` }}>
              <GlassCard>
                <div className="flex flex-col items-center text-center py-4">
                  <div className="text-[var(--color-accent-purple)] mb-3">{s.icon}</div>
                  <div className="text-3xl md:text-4xl font-bold text-[var(--color-accent-gold)] mb-2">{s.value}</div>
                  <div className="text-lg font-semibold text-[var(--color-text-primary)] mb-1">{s.label}</div>
                  <div className="text-sm text-[var(--color-text-secondary)]">{s.desc}</div>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </section>

      {/* Five Modules */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="reveal">
          <SectionTitle title="五大核心治疗模块" subtitle="系统化、科学化的失眠治疗方案" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {treatmentModules.map((m, i) => (
            <div key={m.id} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <Link to="/treatments">
                <GlassCard icon={iconMap[m.icon]} title={m.title}>
                  <p className="text-sm mb-2">{m.subtitle}</p>
                  <p className="text-xs text-[var(--color-text-secondary)] line-clamp-2">{m.description}</p>
                </GlassCard>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <div className="reveal">
          <SectionTitle title="治疗流程" subtitle="8周系统化治疗，逐步重建健康睡眠" />
        </div>
        <div className="reveal">
          <Timeline items={timelineItems} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <div className="reveal max-w-2xl mx-auto glass-card p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] mb-6">
            开始你的睡眠改善之旅
          </h2>
          <Link
            to="/tools"
            className="inline-block px-10 py-3 rounded-full bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)] font-semibold hover:bg-[var(--color-accent-gold)]/80 transition-colors"
          >
            立即开始
          </Link>
        </div>
      </section>
    </div>
  );
}
