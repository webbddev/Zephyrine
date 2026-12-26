'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';
import { useTranslations } from 'next-intl';
import { Moon, Sun } from 'lucide-react';

interface ModeToggleProps {
  variant?: 'header' | 'mobile';
}

export function ModeToggle({ variant = 'header' }: ModeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const t = useTranslations('theme');
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      document.documentElement.classList.remove('theme-transitioning');
    };
  }, []);

  const applyThemeWithTransition = (next: 'light' | 'dark') => {
    const root = document.documentElement;
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    root.classList.add('theme-transitioning');
    // Force reflow so the class applies cleanly before theme class swaps
    void root.offsetWidth;
    setTheme(next);

    timeoutRef.current = window.setTimeout(() => {
      root.classList.remove('theme-transitioning');
      timeoutRef.current = null;
    }, 2300);
  };

  const toggleTheme = () => {
    applyThemeWithTransition(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  if (variant === 'mobile') {
    const options = [
      { value: 'light', label: t('light'), Icon: Sun },
      { value: 'dark', label: t('dark'), Icon: Moon },
    ] as const;

    return (
      <div className="flex flex-col gap-3">
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[#575c61] dark:text-[#d2b595]">
          <Sun className="h-3.5 w-3.5 dark:hidden" strokeWidth={1.6} />
          <Moon className="hidden h-3.5 w-3.5 dark:block" strokeWidth={1.6} />
          {t('label')}
        </span>
        <div
          role="group"
          aria-label={t('label')}
          className="inline-flex items-center gap-2"
        >
          {options.map(({ value, label, Icon }) => {
            const active = resolvedTheme === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => {
                  if (!active) applyThemeWithTransition(value);
                }}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1f1f1f] text-white dark:bg-[#f0dec8] dark:text-[#221914]'
                    : 'bg-white/60 text-[#3d4145] hover:bg-white dark:bg-[#e6c5a3]/12 dark:text-[#e5d5c3] dark:hover:bg-[#e6c5a3]/20'
                }`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={1.6} />
                {label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t('toggle')}
      title={t('toggle')}
      className="relative inline-flex h-8 w-8 items-center justify-center rounded-full text-[#1f1f1f] transition-colors duration-300 hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f1f1f] dark:text-[#f6ece1] dark:hover:bg-[#e6c5a3]/12 dark:focus-visible:outline-[#f0dec8] shrink-0 cursor-pointer"
    >
      <Sun
        data-theme-icon=""
        className="h-[16px] w-[16px] scale-100 rotate-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:scale-0 dark:-rotate-90"
        strokeWidth={1.55}
        aria-hidden="true"
      />
      <Moon
        data-theme-icon=""
        className="absolute h-[16px] w-[16px] scale-0 rotate-90 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:scale-100 dark:rotate-0"
        strokeWidth={1.55}
        aria-hidden="true"
      />
      <span className="sr-only">{t('toggle')}</span>
    </button>
  );
}
