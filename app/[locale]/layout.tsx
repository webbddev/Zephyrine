import type { Metadata } from 'next';
import {
  Italiana,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { ThemeProvider } from '@/components/theme-provider';
import '../globals.css';

const playfair = Playfair_Display({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  weight: ['400', '500', '600'],
  variable: '--font-playfair',
  display: 'swap',
});

const italiana = Italiana({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-italiana',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext', 'cyrillic-ext'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Zephyrine — Winter Garden Couture',
  description:
    'Whimsical winter botanical couture storefront featuring an animated Zephyrine hero with gently swaying blossoms and cape dress.',
  openGraph: {
    title: 'Zephyrine — Winter Garden Couture',
    description:
      'Whimsical winter botanical couture storefront featuring an animated Zephyrine hero with gently swaying blossoms and cape dress.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zephyrine — Winter Garden Couture',
    description:
      'Whimsical winter botanical couture storefront featuring an animated Zephyrine hero with gently swaying blossoms and cape dress.',
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${playfair.variable} ${italiana.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#f4f5f6] text-[#1f1f1f] font-sans antialiased selection:bg-[#f2d0cb] selection:text-[#1f1f1f] dark:bg-[#221914] dark:text-[#f6ece1] dark:selection:bg-[#704d33] dark:selection:text-[#faf2e8]"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <NextIntlClientProvider locale={locale} messages={messages}>
            {children}
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
