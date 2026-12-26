'use client';

import NextLink from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Globe } from 'lucide-react';
import { usePathname } from '@/i18n/navigation';
import { LOCALE_LABELS, routing, type Locale } from '@/i18n/routing';

interface LanguageSwitcherProps {
  variant?: 'header' | 'mobile';
}

function getLocaleHref(pathname: string, locale: Locale) {
  if (locale === routing.defaultLocale) return pathname;
  return pathname === '/' ? `/${locale}` : `/${locale}${pathname}`;
}

export function LanguageSwitcher({ variant = 'header' }: LanguageSwitcherProps) {
  const currentLocale = useLocale();
  const pathname = usePathname();
  const t = useTranslations('nav');

  if (variant === 'mobile') {
    return (
      <div className="flex flex-col gap-3">
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[#575c61] dark:text-[#a6adb5]">
          <Globe className="h-3.5 w-3.5" strokeWidth={1.6} />
          {t('language')}
        </span>
        <div
          role="group"
          aria-label={t('language')}
          className="inline-flex items-center gap-2"
        >
          {routing.locales.map((code) => {
            const active = code === currentLocale;
            return (
              <NextLink
                key={code}
                href={getLocaleHref(pathname, code)}
                scroll={false}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1f1f1f] text-white dark:bg-[#f2f0ee] dark:text-[#141619]'
                    : 'bg-white/60 text-[#3d4145] hover:bg-white dark:bg-white/10 dark:text-[#d5d8dc] dark:hover:bg-white/15'
                }`}
              >
                {LOCALE_LABELS[code].native}
              </NextLink>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={t('language')}
      className="inline-flex items-center gap-1 border-r border-[#1f1f1f]/18 pr-3 dark:border-white/18"
    >
      <Globe
        className="mr-0.5 h-3.5 w-3.5 text-[#1f1f1f]/65 dark:text-[#f2f0ee]/65 shrink-0"
        strokeWidth={1.5}
        aria-hidden="true"
      />
      {routing.locales.map((code, idx) => {
        const active = code === currentLocale;
        return (
          <span key={code} className="inline-flex items-center">
            {idx > 0 && (
              <span
                aria-hidden="true"
                className="mx-0.5 text-[10px] text-[#1f1f1f]/30 dark:text-white/25 select-none"
              >
                /
              </span>
            )}
            <NextLink
              href={getLocaleHref(pathname, code)}
              scroll={false}
              aria-current={active ? 'page' : undefined}
              title={LOCALE_LABELS[code].native}
              className={`inline-flex w-6 items-center justify-center py-0.5 text-xs font-medium tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f1f1f] dark:focus-visible:outline-[#f2f0ee] ${
                active
                  ? 'text-[#1f1f1f] underline underline-offset-4 dark:text-[#f2f0ee]'
                  : 'text-[#1f1f1f]/55 hover:text-[#1f1f1f] dark:text-[#f2f0ee]/55 dark:hover:text-[#f2f0ee]'
              }`}
            >
              {LOCALE_LABELS[code].short}
            </NextLink>
          </span>
        );
      })}
    </div>
  );
}
