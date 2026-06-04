import { NavLink } from 'react-router-dom';
import { Moon } from 'lucide-react';

const footerLinks = [
  { to: '/', label: '首页' },
  { to: '/principles', label: '治疗原理' },
  { to: '/treatments', label: '治疗方案' },
  { to: '/effectiveness', label: '有效性与效果' },
  { to: '/tools', label: '自助工具' },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-[var(--color-glass-border)] bg-[rgba(15,15,45,0.6)] backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Moon className="w-6 h-6 text-[var(--color-accent-gold)]" />
              <span className="text-lg font-bold gradient-text">CBT-I</span>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
              基于认知行为疗法的失眠治疗科普平台，帮助您了解并改善睡眠问题。
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--color-text-primary)] mb-4">快速导航</h4>
            <nav className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent-purple)] transition-colors"
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Disclaimer */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--color-text-primary)] mb-4">重要声明</h4>
            <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
              本网站内容仅供科普参考，不构成医疗建议。如有严重失眠或其他健康问题，请及时咨询专业医生或睡眠专科医师。CBT-I 治疗应在专业人员指导下进行。
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-[var(--color-glass-border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--color-text-secondary)]">
            © {new Date().getFullYear()} CBT-I 失眠治疗科普平台 · 保留所有权利
          </p>
          <p className="text-xs text-[var(--color-text-secondary)]">
            本站内容仅供参考，不可替代专业医疗意见
          </p>
        </div>
      </div>
    </footer>
  );
}
