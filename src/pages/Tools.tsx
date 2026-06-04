import { useState } from 'react';
import GlassCard from '@/components/GlassCard';
import SectionTitle from '@/components/SectionTitle';
import useScrollReveal from '@/hooks/useScrollReveal';
import useLocalStorage from '@/hooks/useLocalStorage';
import { Calculator, BookOpen, CheckSquare } from 'lucide-react';

interface SleepRecord {
  date: string;
  bedtime: string;
  wakeTime: string;
  sleepHours: number;
  wakeCount: number;
  notes: string;
}

const CHECKLIST_ITEMS = [
  '固定时间起床',
  '只有困了才上床',
  '床只用来睡觉',
  '躺20分钟睡不着就起床',
  '白天不补觉',
  '睡前放松练习',
  '记录睡眠日记',
  '练习认知重构',
];

function getEfficiencyColor(eff: number) {
  if (eff > 85) return '#4a7fb5';
  if (eff >= 80) return '#f0c75e';
  return '#e8845c';
}

function getEfficiencyLabel(eff: number) {
  if (eff > 85) return '睡眠效率良好，继续保持！';
  if (eff >= 80) return '睡眠效率尚可，仍有改善空间。';
  return '睡眠效率偏低，建议调整睡眠习惯。';
}

function getEfficiencyTip(eff: number) {
  if (eff > 85) return '你的睡眠习惯很健康，请保持规律的作息时间。';
  if (eff >= 80) return '尝试减少在床上的清醒时间，只有困了才上床。';
  return '建议通过睡眠限制法压缩在床时间，提高睡眠驱动力。';
}

function calcEfficiency(inBedHrs: number, sleepHrs: number) {
  if (inBedHrs <= 0) return 0;
  return Math.min(100, (sleepHrs / inBedHrs) * 100);
}

export default function Tools() {
  useScrollReveal();

  // Sleep efficiency calculator
  const [inBedTime, setInBedTime] = useState('');
  const [sleepTime, setSleepTime] = useState('');
  const [effResult, setEffResult] = useState<number | null>(null);

  const handleCalcEfficiency = () => {
    const inBed = parseFloat(inBedTime);
    const sleep = parseFloat(sleepTime);
    if (isNaN(inBed) || isNaN(sleep) || inBed <= 0 || sleep < 0) return;
    setEffResult(calcEfficiency(inBed, sleep));
  };

  // Sleep diary
  const [records, setRecords] = useLocalStorage<SleepRecord[]>('sleep-diary', []);
  const [form, setForm] = useState<Omit<SleepRecord, 'id'> & { id?: never }>({
    date: new Date().toISOString().slice(0, 10),
    bedtime: '23:00',
    wakeTime: '07:00',
    sleepHours: 7,
    wakeCount: 0,
    notes: '',
  });

  const handleSaveRecord = () => {
    if (!form.date) return;
    const newRecord: SleepRecord = { ...form };
    setRecords((prev) => [newRecord, ...prev].slice(0, 30));
    setForm((f) => ({ ...f, notes: '', wakeCount: 0 }));
  };

  const recentRecords = records.slice(0, 7);

  // CBT-I checklist
  const [checked, setChecked] = useLocalStorage<boolean[]>('cbti-checklist', Array(CHECKLIST_ITEMS.length).fill(false));

  const toggleCheck = (idx: number) => {
    setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      {/* Hero */}
      <div className="text-center mb-16 animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">自助工具</h1>
        <p className="text-[var(--color-text-secondary)] text-lg">开始你的CBT-I实践之旅</p>
      </div>

      {/* Section 1: Sleep Efficiency Calculator */}
      <section className="mb-12 reveal">
        <SectionTitle title="睡眠效率计算器" />
        <GlassCard icon={<Calculator className="w-5 h-5" />} title="计算你的睡眠效率">
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1 text-[var(--color-text-secondary)]">在床时间（小时）</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={inBedTime}
                  onChange={(e) => setInBedTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[rgba(255,255,255,0.08)] border border-[var(--color-glass-border)] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent-purple)]"
                  placeholder="例如 8"
                />
              </div>
              <div>
                <label className="block text-sm mb-1 text-[var(--color-text-secondary)]">实际睡眠时间（小时）</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={sleepTime}
                  onChange={(e) => setSleepTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[rgba(255,255,255,0.08)] border border-[var(--color-glass-border)] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent-purple)]"
                  placeholder="例如 6.5"
                />
              </div>
            </div>
            <button
              onClick={handleCalcEfficiency}
              className="px-6 py-2 rounded-lg bg-[var(--color-accent-purple)] text-white font-medium hover:bg-[var(--color-accent-purple)]/80 transition-colors"
            >
              计算
            </button>
            {effResult !== null && (
              <div className="mt-4 p-4 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[var(--color-glass-border)]">
                <p className="text-3xl font-bold mb-2" style={{ color: getEfficiencyColor(effResult) }}>
                  {effResult.toFixed(1)}%
                </p>
                <p className="text-[var(--color-text-primary)] mb-1">{getEfficiencyLabel(effResult)}</p>
                <p className="text-sm text-[var(--color-text-secondary)]">{getEfficiencyTip(effResult)}</p>
              </div>
            )}
          </div>
        </GlassCard>
      </section>

      {/* Section 2: Sleep Diary */}
      <section className="mb-12 reveal">
        <SectionTitle title="睡眠日记" />
        <GlassCard icon={<BookOpen className="w-5 h-5" />} title="记录每日睡眠数据">
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">日期</label>
                <input type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-[rgba(255,255,255,0.08)] border border-[var(--color-glass-border)] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent-purple)]" />
              </div>
              <div>
                <label className="block text-sm mb-1">就寝时间</label>
                <input type="time" value={form.bedtime} onChange={(e) => setForm((f) => ({ ...f, bedtime: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-[rgba(255,255,255,0.08)] border border-[var(--color-glass-border)] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent-purple)]" />
              </div>
              <div>
                <label className="block text-sm mb-1">起床时间</label>
                <input type="time" value={form.wakeTime} onChange={(e) => setForm((f) => ({ ...f, wakeTime: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-[rgba(255,255,255,0.08)] border border-[var(--color-glass-border)] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent-purple)]" />
              </div>
              <div>
                <label className="block text-sm mb-1">估计实际睡眠时间（小时）</label>
                <input type="number" step="0.5" min="0" value={form.sleepHours} onChange={(e) => setForm((f) => ({ ...f, sleepHours: parseFloat(e.target.value) || 0 }))} className="w-full px-3 py-2 rounded-lg bg-[rgba(255,255,255,0.08)] border border-[var(--color-glass-border)] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent-purple)]" />
              </div>
              <div>
                <label className="block text-sm mb-1">夜间醒来次数</label>
                <input type="number" min="0" value={form.wakeCount} onChange={(e) => setForm((f) => ({ ...f, wakeCount: parseInt(e.target.value) || 0 }))} className="w-full px-3 py-2 rounded-lg bg-[rgba(255,255,255,0.08)] border border-[var(--color-glass-border)] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent-purple)]" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm mb-1">备注</label>
                <textarea value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} rows={2} className="w-full px-3 py-2 rounded-lg bg-[rgba(255,255,255,0.08)] border border-[var(--color-glass-border)] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent-purple)] resize-none" />
              </div>
            </div>
            <button onClick={handleSaveRecord} className="px-6 py-2 rounded-lg bg-[var(--color-accent-purple)] text-white font-medium hover:bg-[var(--color-accent-purple)]/80 transition-colors">
              保存记录
            </button>
          </div>

          {recentRecords.length > 0 && (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-glass-border)]">
                    <th className="py-2 px-2 text-left text-[var(--color-text-secondary)]">日期</th>
                    <th className="py-2 px-2 text-left text-[var(--color-text-secondary)]">就寝</th>
                    <th className="py-2 px-2 text-left text-[var(--color-text-secondary)]">起床</th>
                    <th className="py-2 px-2 text-left text-[var(--color-text-secondary)]">睡眠</th>
                    <th className="py-2 px-2 text-left text-[var(--color-text-secondary)]">醒来</th>
                    <th className="py-2 px-2 text-left text-[var(--color-text-secondary)]">效率</th>
                  </tr>
                </thead>
                <tbody>
                  {recentRecords.map((r, i) => {
                    const eff = calcEfficiency(
                      Math.abs(
                        (new Date(`1970-01-02T${r.wakeTime}`).getTime() - new Date(`1970-01-01T${r.bedtime}`).getTime()) / 3600000
                      ) || r.sleepHours,
                      r.sleepHours
                    );
                    return (
                      <tr key={i} className="border-b border-[var(--color-glass-border)]/50">
                        <td className="py-2 px-2">{r.date}</td>
                        <td className="py-2 px-2">{r.bedtime}</td>
                        <td className="py-2 px-2">{r.wakeTime}</td>
                        <td className="py-2 px-2">{r.sleepHours}h</td>
                        <td className="py-2 px-2">{r.wakeCount}次</td>
                        <td className="py-2 px-2 font-semibold" style={{ color: getEfficiencyColor(eff) }}>{eff.toFixed(1)}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </GlassCard>
      </section>

      {/* Section 3: CBT-I Checklist */}
      <section className="mb-12 reveal">
        <SectionTitle title="CBT-I 实践清单" />
        <GlassCard icon={<CheckSquare className="w-5 h-5" />} title="每日CBT-I实践打卡">
          <div className="space-y-3">
            {CHECKLIST_ITEMS.map((item, idx) => (
              <label key={idx} className="flex items-center gap-3 cursor-pointer group/item">
                <input
                  type="checkbox"
                  checked={checked[idx] ?? false}
                  onChange={() => toggleCheck(idx)}
                  className="w-5 h-5 rounded accent-[var(--color-accent-purple)]"
                />
                <span className={`transition-colors ${checked[idx] ? 'text-[var(--color-accent-gold)] line-through' : 'text-[var(--color-text-primary)] group-hover/item:text-[var(--color-accent-gold)]'}`}>
                  {item}
                </span>
              </label>
            ))}
            <p className="text-sm text-[var(--color-text-secondary)] mt-4">
              已完成 {checked.filter(Boolean).length}/{CHECKLIST_ITEMS.length} 项
            </p>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
