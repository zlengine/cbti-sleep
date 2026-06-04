import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Brain, Activity, AlertTriangle, ArrowRight, Lightbulb, BookOpen } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import SectionTitle from '@/components/SectionTitle';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const p3Factors = [
  { icon: <Brain size={24} />, title: '易感因素', subtitle: 'Predisposing', items: ['性格特质（完美主义、高焦虑倾向）', '家族遗传因素', '生理觉醒倾向'] },
  { icon: <AlertTriangle size={24} />, title: '诱发因素', subtitle: 'Precipitating', items: ['生活压力事件', '疾病或疼痛', '环境变化（时差、噪音等）'] },
  { icon: <Activity size={24} />, title: '维持因素', subtitle: 'Perpetuating', items: ['不良睡眠习惯（床上玩手机等）', '对失眠的焦虑和恐惧', '条件性觉醒（床=清醒）'] },
];

const chronicSteps = [
  { label: '急性失眠', desc: '由压力事件引发的短期睡眠困难' },
  { label: '不良应对行为', desc: '提前上床、赖床、白天补觉等' },
  { label: '条件性觉醒', desc: '床与焦虑、清醒建立条件联结' },
  { label: '慢性失眠', desc: '失眠持续3个月以上，形成恶性循环' },
];

const cognitiveItems = [
  { icon: <Lightbulb size={22} />, title: '识别和改变灾难化思维', desc: '觉察"再睡不着明天就完了"等极端想法，用客观证据替代' },
  { icon: <Brain size={22} />, title: '减少对睡眠的过度关注', desc: '越关注睡眠越焦虑，学会放下对睡眠的执念' },
  { icon: <BookOpen size={22} />, title: '建立合理的睡眠期望', desc: '打破"必须睡8小时"等不切实际的标准' },
];

const behavioralItems = [
  { icon: <Activity size={22} />, title: '通过睡眠限制增加睡眠驱动力', desc: '限制卧床时间，让身体真正渴望睡眠' },
  { icon: <Lightbulb size={22} />, title: '通过刺激控制重建床与睡眠的联结', desc: '让床重新成为睡眠的信号，而非清醒的信号' },
  { icon: <BookOpen size={22} />, title: '建立健康的睡眠习惯', desc: '规律作息、优化环境、放松仪式' },
];

export default function Principles() {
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

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-24 px-6 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 animate-fade-in-up">CBT-I 治疗原理</h1>
        <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          理解失眠背后的科学机制，才能从根本上打破失眠的恶性循环
        </p>
      </section>

      {/* 3P Model */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <div className="reveal">
          <SectionTitle title="失眠是如何形成的" subtitle="Spielman 3P 模型：失眠的三因素理论" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {p3Factors.map((f, i) => (
            <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.15}s` }}>
              <GlassCard icon={f.icon} title={f.title}>
                <p className="text-xs text-[var(--color-accent-gold)] mb-3 font-semibold">{f.subtitle}</p>
                <ul className="space-y-2">
                  {f.items.map((item, j) => (
                    <li key={j} className="text-sm flex items-start gap-2">
                      <span className="text-[var(--color-accent-purple)] mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-2 mt-6 text-[var(--color-text-secondary)] text-sm reveal">
          <span>易感因素</span><ArrowRight size={16} />
          <span>诱发因素</span><ArrowRight size={16} />
          <span>维持因素</span><ArrowRight size={16} />
          <span className="text-[var(--color-accent-coral)] font-semibold">慢性失眠</span>
        </div>
      </section>

      {/* Acute → Chronic */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <div className="reveal">
          <SectionTitle title="急性失眠如何转变为慢性失眠" subtitle="不良应对行为是失眠慢性化的关键推手" />
        </div>
        <div className="flex flex-col md:flex-row items-stretch gap-4 reveal">
          {chronicSteps.map((step, i) => (
            <div key={i} className="flex-1 flex flex-col items-center">
              <div className="glass-card p-5 text-center flex-1 w-full">
                <div className="text-sm font-bold text-[var(--color-accent-gold)] mb-2">步骤 {i + 1}</div>
                <h4 className="text-base font-semibold text-[var(--color-text-primary)] mb-2">{step.label}</h4>
                <p className="text-xs text-[var(--color-text-secondary)]">{step.desc}</p>
              </div>
              {i < chronicSteps.length - 1 && (
                <ArrowRight size={20} className="text-[var(--color-accent-purple)] my-2 md:my-0 md:ml-2 rotate-90 md:rotate-0 flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
        <div className="mt-8 glass-card p-6 max-w-3xl mx-auto text-center reveal">
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
            当急性失眠发生后，患者常采取提前上床"等睡"、早上赖床补觉、白天长时间小睡等应对方式。
            这些行为看似合理，实则削弱了睡眠驱动力，破坏了床与睡眠的条件联结，使短暂的失眠逐渐固化为慢性问题。
          </p>
        </div>
      </section>

      {/* How CBT-I breaks the cycle */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <div className="reveal">
          <SectionTitle title="CBT-I 如何打破失眠循环" subtitle="从认知和行为两个层面同时干预" />
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="reveal">
            <h3 className="text-xl font-semibold text-[var(--color-accent-purple)] mb-4 text-center">认知层面</h3>
            <div className="space-y-4">
              {cognitiveItems.map((item, i) => (
                <GlassCard key={i} icon={item.icon} title={item.title}>
                  <p className="text-sm">{item.desc}</p>
                </GlassCard>
              ))}
            </div>
          </div>
          <div className="reveal" style={{ transitionDelay: '0.15s' }}>
            <h3 className="text-xl font-semibold text-[var(--color-accent-gold)] mb-4 text-center">行为层面</h3>
            <div className="space-y-4">
              {behavioralItems.map((item, i) => (
                <GlassCard key={i} icon={item.icon} title={item.title}>
                  <p className="text-sm">{item.desc}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scientific Basis */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <div className="reveal">
          <SectionTitle title="CBT-I 的科学基础" subtitle="循证医学最高等级推荐" />
        </div>
        <div className="reveal glass-card p-8">
          <ul className="space-y-4">
            {[
              'CBT-I 拥有超过30年的临床研究积累，数百项随机对照试验（RCT）证实其有效性',
              '美国医师协会（ACP）将 CBT-I 列为慢性失眠的一线推荐治疗方案（A级推荐）',
              '欧洲睡眠研究学会、美国睡眠医学学会等权威机构均推荐 CBT-I 作为首选治疗',
              '长期随访研究表明，CBT-I 的治疗效果在治疗结束后仍可持续数年，远优于药物治疗',
              'CBT-I 无药物副作用，无依赖风险，适用于各年龄段人群，包括老年人和孕妇',
            ].map((point, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-accent-purple)]/20 text-[var(--color-accent-purple)] flex items-center justify-center text-xs font-bold mt-0.5">
                  {i + 1}
                </span>
                <span className="text-[var(--color-text-secondary)]">{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-center mt-10 reveal">
          <Link
            to="/treatments"
            className="inline-block px-8 py-3 rounded-full bg-[var(--color-accent-purple)] text-white font-semibold hover:bg-[var(--color-accent-purple)]/80 transition-colors"
          >
            了解具体治疗方案
          </Link>
        </div>
      </section>
    </div>
  );
}
