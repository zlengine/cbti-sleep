import { AlertTriangle, CheckCircle, XCircle, TrendingUp, Clock, Shield, Heart } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import SectionTitle from '@/components/SectionTitle';
import Timeline from '@/components/Timeline';
import { comparisonData } from '@/data/cbtiData';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const barData = [
  { label: '入睡时间缩短', value: 55, display: '50-60%' },
  { label: '醒后难以入睡减少', value: 45, display: '40-50%' },
  { label: '睡眠效率提升至', value: 85, display: '85%+' },
  { label: '总睡眠时间延长', value: 40, display: '30-60分钟' },
  { label: '长期有效率', value: 75, display: '70-80%' },
];

const timelineItems = [
  { week: '第1-2周', title: '评估期', description: '开始睡眠日记，可能感觉更困' },
  { week: '第3-4周', title: '见效期', description: '睡眠限制开始见效，睡眠效率提升' },
  { week: '第5-6周', title: '延长期', description: '睡眠时间逐步延长，入睡更快' },
  { week: '第7-8周', title: '巩固期', description: '巩固效果，建立新的睡眠模式' },
];

const comparisonRows = [
  { metric: '起效时间', cbti: '2-4周', med: '立即' },
  { metric: '长期疗效', cbti: '持久', med: '停药反弹' },
  { metric: '依赖风险', cbti: '无', med: '有' },
  { metric: '副作用', cbti: '几乎无', med: '多种' },
  { metric: '改善睡眠结构', cbti: '是', med: '否' },
  { metric: '解决根本原因', cbti: '是', med: '否' },
];

export default function Effectiveness() {
  useScrollReveal();

  return (
    <div className="min-h-screen py-16 px-4">
      {/* Hero */}
      <div className="max-w-4xl mx-auto text-center mb-20 reveal">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">有效性与预期效果</h1>
        <p className="text-[var(--color-text-secondary)] text-lg max-w-2xl mx-auto">
          基于循证医学的研究数据
        </p>
      </div>

      {/* Section 1: 临床研究数据 */}
      <section className="max-w-4xl mx-auto mb-20 reveal">
        <SectionTitle title="临床研究数据" subtitle="CBT-I在多项临床研究中展现出显著疗效" />
        <div className="glass-card p-8">
          <div className="space-y-6">
            {barData.map((item) => (
              <div key={item.label}>
                <div className="flex justify-between mb-2">
                  <span className="text-[var(--color-text-primary)] font-medium">{item.label}</span>
                  <span className="text-[var(--color-accent-gold)] font-bold">{item.display}</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-bar-fill"
                    style={{
                      width: `${item.value}%`,
                      background: `linear-gradient(90deg, var(--color-accent-purple), var(--color-accent-gold))`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: 预期时间线 */}
      <section className="max-w-4xl mx-auto mb-20 reveal">
        <SectionTitle title="预期时间线" subtitle="了解治疗各阶段的预期变化" />
        <Timeline items={timelineItems} />
      </section>

      {/* Section 3: CBT-I vs 安眠药对比 */}
      <section className="max-w-4xl mx-auto mb-20 reveal">
        <SectionTitle title="CBT-I vs 安眠药对比" subtitle="了解两种治疗方式的核心差异" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-glass-border)]">
                <th className="py-4 px-4 text-left text-[var(--color-text-secondary)]">对比维度</th>
                <th className="py-4 px-4 text-center">
                  <span className="inline-flex items-center gap-2 text-[var(--color-accent-purple)] font-bold">
                    <Shield className="w-4 h-4" /> CBT-I
                  </span>
                </th>
                <th className="py-4 px-4 text-center">
                  <span className="inline-flex items-center gap-2 text-[var(--color-accent-coral)] font-bold">
                    <AlertTriangle className="w-4 h-4" /> 安眠药
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.metric} className="border-b border-[var(--color-glass-border)] hover:bg-[rgba(255,255,255,0.03)] transition-colors">
                  <td className="py-4 px-4 font-medium text-[var(--color-text-primary)]">{row.metric}</td>
                  <td className="py-4 px-4 text-center">
                    <span className="inline-flex items-center gap-1 text-[var(--color-accent-purple)]">
                      <CheckCircle className="w-4 h-4" /> {row.cbti}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="inline-flex items-center gap-1 text-[var(--color-accent-coral)]">
                      <XCircle className="w-4 h-4" /> {row.med}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 4: 注意事项 */}
      <section className="max-w-4xl mx-auto mb-20 reveal">
        <SectionTitle title="注意事项" />
        <div className="grid md:grid-cols-2 gap-6">
          <GlassCard title="适用人群" icon={<CheckCircle className="w-5 h-5 text-green-400" />}>
            <ul className="space-y-2 text-sm">
              <li>• 慢性失眠患者（失眠持续3个月以上）</li>
              <li>• 入睡困难或睡眠维持困难者</li>
              <li>• 对安眠药依赖希望减药者</li>
              <li>• 愿意积极参与自我管理者</li>
            </ul>
          </GlassCard>
          <GlassCard title="不适用人群" icon={<XCircle className="w-5 h-5 text-red-400" />}>
            <ul className="space-y-2 text-sm">
              <li>• 严重精神疾病未控制者</li>
              <li>• 急性期躁狂或重度抑郁患者</li>
              <li>• 严重睡眠呼吸暂停未治疗者</li>
              <li>• 认知功能严重受损者</li>
            </ul>
          </GlassCard>
          <GlassCard title="何时需要就医" icon={<Heart className="w-5 h-5 text-[var(--color-accent-coral)]" />}>
            <ul className="space-y-2 text-sm">
              <li>• 失眠伴随严重日间功能障碍</li>
              <li>• 怀疑存在其他睡眠障碍</li>
              <li>• 自我调整4-6周无改善</li>
              <li>• 出现严重焦虑或抑郁情绪</li>
            </ul>
          </GlassCard>
          <GlassCard title="重要声明" icon={<AlertTriangle className="w-5 h-5 text-[var(--color-accent-gold)]" />}>
            <div className="p-4 rounded-xl bg-[var(--color-accent-gold)]/10 border border-[var(--color-accent-gold)]/30">
              <p className="text-[var(--color-accent-gold)] font-semibold text-sm">
                CBT-I不能替代专业医疗诊断
              </p>
              <p className="text-[var(--color-text-secondary)] text-xs mt-2">
                本内容仅供教育参考，不构成医疗建议。如有严重睡眠问题，请咨询专业医生或睡眠专科。
              </p>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
