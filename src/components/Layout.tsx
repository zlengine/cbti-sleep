import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Moon, Menu, X } from 'lucide-react';

const navLinks = [
  { to: '/', label: '首页' },
  { to: '/principles', label: '治疗原理' },
  { to: '/treatments', label: '治疗方案' },
  { to: '/effectiveness', label: '有效性与效果' },
  { to: '/tools', label: '自助工具' },
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="relative z-10 min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[rgba(15,15,45,0.8)] backdrop-blur-xl border-b border-[var(--color-glass-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <NavLink to="/" className="flex items-center gap-2 group">
              <Moon className="w-7 h-7 text-[var(--color-accent-gold)] group-hover:text-[var(--color-accent-gold)] transition-transform group-hover:rotate-12" />
              <span className="text-xl font-bold tracking-wide gradient-text">CBT-I</span>
            </NavLink>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-[var(--color-accent-purple)]/20 text-[var(--color-accent-gold)]'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[rgba(255,255,255,0.05)]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[rgba(255,255,255,0.05)] transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="切换菜单"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-4 pb-4 space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[var(--color-accent-purple)]/20 text-[var(--color-accent-gold)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[rgba(255,255,255,0.05)]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
}
