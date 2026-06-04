import { Clock, BedDouble, Brain, Sparkles, Wind, Lightbulb, AlertTriangle } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import Accordion from '@/components/Accordion';
import SectionTitle from '@/components/SectionTitle';
import { treatmentModules, cognitiveDistortions, sleepHygieneRules, relaxationTechniques } from '@/data/cbtiData';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const categoryIcons: Record<string, React.ReactNode> = {
  '饮食': <Lightbulb className="w-5 h-5" />,
  '环境': <Sparkles className="w-5 h-5" />,
  '运动': <Wind className="w-5 h-5" />,
  '行为': <Brain className="w-5 h-5" />,
};

export default function Treatments() {
  useScrollReveal();

  return (
    <div className="min-h-screen py-16 px-4">
      {/* Hero */}
      <div className="max-w-4xl mx-auto text-center mb-20 reveal">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">五大核心治疗方案</h1>
        <p className="text-[var(--color-text-secondary)] text-lg max-w-2xl mx-auto">
          每个方案都经过临床验证，协同使用效果最佳
        </p>
      </div>

      {/* Module 1: 睡眠限制疗法 */}
      <section className="max-w-4xl mx-auto mb-20 reveal">
        <SectionTitle
          title={`模块一：${treatmentModules[0].title}`}
          subtitle={treatmentModules[0].description}
        />
        <div className="space-y-3">
          {[
            '记录1-2周睡眠日记，计算平均实际睡眠时间',
            '将在床时间限制为接近实际睡眠时间（不低于5小时）',
            '设定固定的起床时间（每天相同）',
            '当睡眠效率≥85%持续一周，增加15分钟在床时间',
            '当睡眠效率<80%，减少15分钟在床时间',
            '重复调整直到达到理想的睡眠时间',
          ].map((step, i) => (
            <Accordion key={i} title={step} stepNumber={i + 1}>
              <p>{treatmentModules[0].steps[i]}</p>
            </Accordion>
          ))}
        </div>
        <div className="mt-6 glass-card p-5 border-l-4 border-[var(--color-accent-gold)]">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-[var(--color-accent-gold)]" />
            <span className="font-semibold text-[var(--color-accent-gold)]">注意事项</span>
          </div>
          <ul className="space-y-1 text-sm">
            {treatmentModules[0].tips.map((tip, i) => (
              <li key={i}>• {tip}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Module 2: 刺激控制疗法 */}
      <section className="max-w-4xl mx-auto mb-20 reveal">
        <SectionTitle
          title={`模块二：${treatmentModules[1].title}`}
          subtitle={treatmentModules[1].description}
        />
        <div className="space-y-3">
          {[
            '只有困了才上床',
            '床只用来睡觉（不看手机、不看电视）',
            '躺20分钟睡不着，立刻起床离开卧室',
            '困了再回床（重复步骤3如有必要）',
            '每天固定时间起床',
            '白天不补觉、不午睡',
          ].map((step, i) => (
            <Accordion key={i} title={step} stepNumber={i + 1}>
              <p>{treatmentModules[1].steps[i]}</p>
            </Accordion>
          ))}
        </div>
      </section>

      {/* Module 3: 认知重构 */}
      <section className="max-w-4xl mx-auto mb-20 reveal">
        <SectionTitle
          title={`模块三：${treatmentModules[2].title}`}
          subtitle={treatmentModules[2].description}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-glass-border)]">
                <th className="py-3 px-4 text-left text-[var(--color-accent-gold)] font-semibold">扭曲类型</th>
                <th className="py-3 px-4 text-left text-[var(--color-accent-coral)] font-semibold">原始想法</th>
                <th className="py-3 px-4 text-left text-[var(--color-accent-purple)] font-semibold">重构想法</th>
              </tr>
            </thead>
            <tbody>
              {cognitiveDistortions.map((d) => (
                <tr key={d.id} className="border-b border-[var(--color-glass-border)] hover:bg-[rgba(255,255,255,0.03)] transition-colors">
                  <td className="py-3 px-4 font-medium text-[var(--color-accent-gold)] whitespace-nowrap">{d.type}</td>
                  <td className="py-3 px-4 text-[var(--color-text-secondary)]">{d.thought}</td>
                  <td className="py-3 px-4 text-[var(--color-text-primary)]">{d.reframed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <GlassCard className="mt-6">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="w-5 h-5 text-[var(--color-accent-gold)]" />
            <span className="font-semibold text-[var(--color-accent-gold)]">练习建议</span>
          </div>
          <ul className="space-y-1 text-sm">
            {treatmentModules[2].tips.map((tip, i) => (
              <li key={i}>• {tip}</li>
            ))}
          </ul>
        </GlassCard>
      </section>

      {/* Module 4: 睡眠卫生教育 */}
      <section className="max-w-4xl mx-auto mb-20 reveal">
        <SectionTitle
          title={`模块四：${treatmentModules[3].title}`}
          subtitle={treatmentModules[3].description}
        />
        <div className="grid md:grid-cols-2 gap-6">
          {['饮食', '环境', '运动', '行为'].map((category) => {
            const rules = sleepHygieneRules.filter((r) => r.category === category);
            return (
              <GlassCard key={category} title={category} icon={categoryIcons[category]}>
                <ul className="space-y-3">
                  {rules.map((rule) => (
                    <li key={rule.id} className="flex gap-2">
                      <span className="text-[var(--color-accent-gold)] mt-0.5">●</span>
                      <div>
                        <p className="text-[var(--color-text-primary)] font-medium">{rule.rule}</p>
                        <p className="text-xs text-[var(--color-text-secondary)] mt-1">{rule.reason}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* Module 5: 放松训练 */}
      <section className="max-w-4xl mx-auto mb-20 reveal">
        <SectionTitle
          title={`模块五：${treatmentModules[4].title}`}
          subtitle={treatmentModules[4].description}
        />
        <div className="space-y-6">
          {relaxationTechniques.slice(0, 3).map((tech) => (
            <GlassCard key={tech.id} title={`${tech.name}（${tech.duration}）`}>
              <p className="mb-4 text-sm">{tech.description}</p>
              <div className="space-y-2">
                {tech.steps.map((step, i) => (
                  <Accordion key={i} title={step} stepNumber={i + 1}>
                    <p className="text-sm">{step}</p>
                  </Accordion>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {tech.benefits.map((b, i) => (
                  <span key={i} className="text-xs px-3 py-1 rounded-full bg-[var(--color-accent-purple)]/15 text-[var(--color-accent-purple)]">
                    {b}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
