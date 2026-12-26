import type { Metadata } from 'next';
import {
  Italiana,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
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
  subsets: ['latin'],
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${italiana.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#f4f5f6] text-[#1f1f1f] font-sans antialiased selection:bg-[#f2d0cb] selection:text-[#1f1f1f]"
      >
        {children}
      </body>
    </html>
  );
}
