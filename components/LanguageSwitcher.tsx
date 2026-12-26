'use client';

import NextLink from 'next/link';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { useLocale, useTranslations } from 'next-intl';
import { Check, ChevronDown, Globe } from 'lucide-react';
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
  const currentLocale = useLocale() as Locale;
  const pathname = usePathname();
  const t = useTranslations('nav');
  const activeLabel =
    LOCALE_LABELS[currentLocale] ?? LOCALE_LABELS[routing.defaultLocale];

  if (variant === 'mobile') {
    return (
      <div className="flex flex-col gap-3">
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[#575c61] dark:text-[#d2b595]">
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
                    ? 'bg-[#1f1f1f] text-white dark:bg-[#f0dec8] dark:text-[#221914]'
                    : 'bg-white/60 text-[#3d4145] hover:bg-white dark:bg-[#e6c5a3]/12 dark:text-[#e5d5c3] dark:hover:bg-[#e6c5a3]/20'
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
    <>
      {/* Tablet compact dropdown (sm to lg) to prevent header overflow */}
      <div className="inline-flex lg:hidden items-center border-r border-[#1f1f1f]/18 pr-2.5 dark:border-[#e6c5a3]/22">
        <DropdownMenu.Root modal={false}>
          <DropdownMenu.Trigger asChild>
            <button
              type="button"
              aria-label={t('language')}
              title={activeLabel.native}
              className="inline-flex h-8 w-[64px] items-center justify-center gap-1 rounded-full text-xs font-medium tracking-[0.04em] text-[#1f1f1f] transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f1f1f] dark:text-[#f6ece1] dark:hover:bg-[#e6c5a3]/12 dark:focus-visible:outline-[#f0dec8] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe
                className="h-3.5 w-3.5 text-[#1f1f1f]/70 dark:text-[#f6ece1]/75 shrink-0"
                strokeWidth={1.55}
                aria-hidden="true"
              />
              <span className="inline-block w-5 text-center">
                {activeLabel.short}
              </span>
              <ChevronDown
                className="h-3 w-3 text-[#1f1f1f]/60 dark:text-[#f6ece1]/65 shrink-0"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </button>
          </DropdownMenu.Trigger>

          <DropdownMenu.Portal>
            <DropdownMenu.Content
              align="end"
              sideOffset={10}
              className="z-50 min-w-[144px] overflow-hidden rounded-xl border border-[#d6dce0]/85 bg-white/95 p-1 text-[#1f1f1f] shadow-[0_14px_38px_rgba(20,24,28,0.14)] backdrop-blur-md dark:border-[#e6c5a3]/18 dark:bg-[#2a1f18]/95 dark:text-[#f6ece1] dark:shadow-[0_16px_42px_rgba(18,10,5,0.5)]"
            >
              {routing.locales.map((code) => {
                const active = code === currentLocale;
                return (
                  <DropdownMenu.Item key={code} asChild>
                    <NextLink
                      href={getLocaleHref(pathname, code)}
                      scroll={false}
                      aria-current={active ? 'page' : undefined}
                      className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm outline-none transition-colors hover:bg-[#eef1f3] focus:bg-[#eef1f3] dark:hover:bg-[#e6c5a3]/14 dark:focus:bg-[#e6c5a3]/14"
                    >
                      <span className="inline-flex items-center gap-2">
                        <span className="w-5 text-[11px] font-medium tracking-[0.04em] opacity-60">
                          {LOCALE_LABELS[code].short}
                        </span>
                        <span>{LOCALE_LABELS[code].native}</span>
                      </span>
                      {active && (
                        <Check
                          className="h-3.5 w-3.5 opacity-80"
                          strokeWidth={1.8}
                        />
                      )}
                    </NextLink>
                  </DropdownMenu.Item>
                );
              })}
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>

      {/* Desktop inline switcher (lg and up) with fixed widths to prevent layout shift */}
      <div
        role="group"
        aria-label={t('language')}
        className="hidden lg:inline-flex items-center gap-1 border-r border-[#1f1f1f]/18 pr-3 dark:border-[#e6c5a3]/22"
      >
        <Globe
          className="mr-0.5 h-3.5 w-3.5 text-[#1f1f1f]/65 dark:text-[#f6ece1]/70 shrink-0"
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
                  className="mx-0.5 text-[10px] text-[#1f1f1f]/30 dark:text-[#e6c5a3]/35 select-none"
                >
                  /
                </span>
              )}
              <NextLink
                href={getLocaleHref(pathname, code)}
                scroll={false}
                aria-current={active ? 'page' : undefined}
                title={LOCALE_LABELS[code].native}
                className={`inline-flex w-6 items-center justify-center py-0.5 text-xs font-medium tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f1f1f] dark:focus-visible:outline-[#f0dec8] ${
                  active
                    ? 'text-[#1f1f1f] underline underline-offset-4 dark:text-[#faf2e8]'
                    : 'text-[#1f1f1f]/55 hover:text-[#1f1f1f] dark:text-[#cbb6a1]/70 dark:hover:text-[#faf2e8]'
                }`}
              >
                {LOCALE_LABELS[code].short}
              </NextLink>
            </span>
          );
        })}
      </div>
    </>
  );
}
