'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { Check, Menu, ShoppingBag, X } from 'lucide-react';
import {
  HERO_IMAGE_SRC,
  LOOKBOOK_NOTES,
  PRODUCTS,
  type ProductItem,
} from '@/lib/catalog';
import { ZephyrineParallaxHero } from '@/components/ZephyrineParallaxHero';
import { CartDrawer, type CartEntry } from '@/components/CartDrawer';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ModeToggle } from '@/components/mode-toggle';

export function ZephyrineExperience() {
  const tNav = useTranslations('nav');
  const tHero = useTranslations('hero');
  const tShop = useTranslations('shop');
  const tProducts = useTranslations('products');
  const tLookbook = useTranslations('lookbook');
  const tStory = useTranslations('story');
  const tFooter = useTranslations('footer');

  const navLinks = [
    { label: tNav('shop'), href: '#shop' },
    { label: tNav('lookbook'), href: '#lookbook' },
    { label: tNav('ourStory'), href: '#our-story' },
  ];

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartEntry[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>(() =>
    Object.fromEntries(PRODUCTS.map((p) => [p.id, p.sizes[0]]))
  );
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: ProductItem) => {
    const size = selectedSizes[product.id] ?? product.sizes[0];
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (entry) => entry.product.id === product.id && entry.size === size
      );
      if (idx >= 0) {
        return prev.map((entry, i) =>
          i === idx ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    setAddedFeedback(product.id);
    window.setTimeout(() => {
      setAddedFeedback((current) => (current === product.id ? null : current));
    }, 1500);
  };

  const handleUpdateQty = (id: string, size: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.product.id === id && entry.size === size
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string, size: string) => {
    setCartItems((prev) =>
      prev.filter((entry) => !(entry.product.id === id && entry.size === size))
    );
  };

  const handleNewsletter = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f5f6] text-[#1f1f1f] dark:bg-[#221914] dark:text-[#f6ece1]">
      {/* Fixed 3-zone translucent frosted top navigation */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#e9ecef]/85 backdrop-blur-md border-b border-[#d5dade]/80 dark:bg-[#261c15]/88 dark:border-[#e6c5a3]/14'
            : 'bg-[#e5e8eb]/45 backdrop-blur-sm border-b border-white/25 dark:bg-[#221914]/56 dark:border-[#e6c5a3]/12'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-[78px] w-full max-w-[1440px] items-center justify-between gap-3 sm:gap-4 lg:gap-6 px-4 sm:px-6 lg:px-12">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-serif text-[clamp(1.45rem,2.3vw,2.2rem)] font-normal leading-none tracking-[-0.02em] text-[#1f1f1f] dark:text-[#f6ece1] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f1f1f] dark:focus-visible:outline-[#f0dec8]"
          >
            Zephyrine
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label={tNav('primaryAria')}
            className="hidden md:flex items-center gap-5 lg:gap-10 min-w-0"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="relative text-sm lg:text-[15px] font-normal tracking-[0.01em] text-[#1f1f1f] dark:text-[#f6ece1] whitespace-nowrap shrink-0 transition-opacity hover:opacity-70 after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[#1f1f1f] dark:after:bg-[#f0dec8] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f1f1f] dark:focus-visible:outline-[#f0dec8]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language switcher + Theme toggle + Cart action (+ mobile menu toggle) */}
          <div className="flex items-center gap-2 lg:gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 lg:gap-2">
              <LanguageSwitcher variant="header" />
              <ModeToggle variant="header" />
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={
                totalCount > 0
                  ? tNav('openBagCount', { count: totalCount })
                  : tNav('openBag')
              }
              className="inline-flex h-10 items-center gap-1.5 lg:gap-2 text-sm lg:text-[15px] font-normal text-[#1f1f1f] dark:text-[#f6ece1] whitespace-nowrap shrink-0 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f1f1f] dark:focus-visible:outline-[#f0dec8] sm:min-w-[82px] lg:min-w-[96px] sm:justify-start"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.45} />
              <span>{tNav('cart')}</span>
              {totalCount > 0 && (
                <span className="tabular-nums text-xs font-medium text-[#1f1f1f] dark:text-[#f0dec8]">
                  ({totalCount})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={tNav('openMenu')}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full text-[#1f1f1f] dark:text-[#f6ece1] transition-colors hover:bg-white/40 dark:hover:bg-[#e6c5a3]/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f1f1f] dark:focus-visible:outline-[#f0dec8]"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen frosted navigation overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#e8ebee]/95 dark:bg-[#221914]/96 px-6 py-6 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-3xl font-normal tracking-[-0.02em] text-[#1f1f1f] dark:text-[#f6ece1]">
                Zephyrine
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={tNav('closeMenu')}
                className="flex h-11 w-11 items-center justify-center rounded-full text-[#1f1f1f] dark:text-[#f6ece1] hover:bg-white/50 dark:hover:bg-[#e6c5a3]/12"
              >
                <X className="h-6 w-6" strokeWidth={1.4} />
              </button>
            </div>

            <nav className="flex flex-col gap-6" aria-label={tNav('mobileAria')}>
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.35 }}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="font-serif text-4xl font-normal text-[#1f1f1f] dark:text-[#f6ece1]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-5">
              <LanguageSwitcher variant="mobile" />
              <ModeToggle variant="mobile" />
              <p className="text-xs text-[#575c61] dark:text-[#bda690]">
                {tHero('mobileTagline')}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="top">
        <ZephyrineParallaxHero onNavigate={scrollToSection} />

        {/* Shop Section — Featured Winter Garden Edit */}
        <section
          id="shop"
          className="mx-auto w-full max-w-[1280px] px-6 py-24 md:px-12 md:py-28"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mb-14 flex flex-col justify-between gap-4 border-b border-[#dde1e4] dark:border-[#e6c5a3]/14 pb-8 md:flex-row md:items-end"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.08em] text-[#666c71] dark:text-[#d2b595]">
                {tShop('eyebrow')}
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#1f1f1f] dark:text-[#faf2e8]">
                {tShop('heading')}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#575c61] dark:text-[#cbb6a1]">
              {tShop('intro')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {PRODUCTS.map((product, index) => {
              const selectedSize = selectedSizes[product.id] ?? product.sizes[0];
              const isAdded = addedFeedback === product.id;
              const productName = tProducts(`${product.id}.name`);
              const productCategory = tProducts(`${product.id}.category`);
              const productSummary = tProducts(`${product.id}.summary`);
              const productBadge = product.badge
                ? tProducts(`${product.id}.badge`)
                : null;

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.75,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#e7eaed] dark:bg-[#32251c]">
                    <img
                      src={HERO_IMAGE_SRC}
                      alt={productName}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: product.imagePosition }}
                      className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${product.imageScale}`}
                    />
                  </div>

                  <div className="mt-5 flex flex-1 flex-col">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-xs text-[#666c71] dark:text-[#d2b595]">
                        {productCategory}
                        {productBadge ? ` · ${productBadge}` : ''}
                      </span>
                      <span className="text-[15px] font-medium tabular-nums text-[#1f1f1f] dark:text-[#f6ece1]">
                        ${product.price}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-serif text-xl font-medium text-[#1f1f1f] dark:text-[#faf2e8]">
                      {productName}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#575c61] dark:text-[#cbb6a1]">
                      {productSummary}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-1.5">
                      {product.sizes.map((size) => {
                        const active = selectedSize === size;
                        const label =
                          size === 'One Size' ? tShop('oneSize') : size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() =>
                              setSelectedSizes((prev) => ({
                                ...prev,
                                [product.id]: size,
                              }))
                            }
                            className={`h-8 min-w-[40px] rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                              active
                                ? 'bg-[#1f1f1f] text-white dark:bg-[#f0dec8] dark:text-[#221914]'
                                : 'bg-[#e9ecef] text-[#3d4145] hover:bg-[#dce1e5] dark:bg-[#e6c5a3]/12 dark:text-[#e5d5c3] dark:hover:bg-[#e6c5a3]/20'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#1f1f1f] text-sm font-medium text-[#1f1f1f] transition-colors duration-200 hover:bg-[#1f1f1f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f1f1f] dark:border-[#e6c5a3]/65 dark:text-[#f6ece1] dark:hover:bg-[#f0dec8] dark:hover:text-[#221914] dark:focus-visible:outline-[#f0dec8]"
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4" strokeWidth={1.8} />
                          {tShop('addedToCart')}
                        </>
                      ) : (
                        tShop('addToCart')
                      )}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Lookbook Band */}
        <section
          id="lookbook"
          className="border-y border-[#e2e5e7] bg-[#edf0f2]/75 dark:border-[#e6c5a3]/14 dark:bg-[#2a1f18]/88 py-24 md:py-28"
        >
          <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="mb-14 max-w-xl"
            >
              <p className="text-xs font-medium tracking-[0.08em] text-[#666c71] dark:text-[#d2b595]">
                {tLookbook('eyebrow')}
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#1f1f1f] dark:text-[#faf2e8]">
                {tLookbook('heading')}
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              {LOOKBOOK_NOTES.map((item, idx) => {
                const title = tLookbook(`items.${item.id}.title`);
                const caption = tLookbook(`items.${item.id}.caption`);
                return (
                  <motion.figure
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.75,
                      delay: idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex flex-col"
                  >
                    <div className="aspect-[16/11] w-full overflow-hidden rounded-xl bg-[#dce0e4] dark:bg-[#38291f]">
                      <img
                        src={HERO_IMAGE_SRC}
                        alt={title}
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: item.imagePosition }}
                        className={`h-full w-full object-cover ${item.imageScale}`}
                      />
                    </div>
                    <figcaption className="mt-5">
                      <span className="text-xs tabular-nums text-[#666c71] dark:text-[#d2b595]">
                        {item.index}. {title}
                      </span>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#4f5459] dark:text-[#cbb6a1]">
                        {caption}
                      </p>
                    </figcaption>
                  </motion.figure>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section
          id="our-story"
          className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-6 py-24 md:grid-cols-2 md:gap-16 md:px-12 md:py-28"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#dfe3e7] dark:bg-[#32251c]"
          >
            <img
              src={HERO_IMAGE_SRC}
              alt={tStory('imageAlt')}
              referrerPolicy="no-referrer"
              style={{ objectPosition: '50% 42%' }}
              className="h-full w-full object-cover scale-[1.15]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-lg"
          >
            <p className="text-xs font-medium tracking-[0.08em] text-[#666c71] dark:text-[#d2b595]">
              {tStory('eyebrow')}
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#1f1f1f] dark:text-[#faf2e8]">
              {tStory('heading')}
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#4f5459] dark:text-[#cbb6a1]">
              {tStory('body')}
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-[#dde1e4] dark:border-[#e6c5a3]/14 pt-6">
              <div>
                <p className="font-serif text-2xl tabular-nums text-[#1f1f1f] dark:text-[#faf2e8]">
                  {tStory('stats.layersValue')}
                </p>
                <p className="mt-1 text-xs text-[#666c71] dark:text-[#d2b595]">
                  {tStory('stats.layersLabel')}
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl tabular-nums text-[#1f1f1f] dark:text-[#faf2e8]">
                  {tStory('stats.silkValue')}
                </p>
                <p className="mt-1 text-xs text-[#666c71] dark:text-[#d2b595]">
                  {tStory('stats.silkLabel')}
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl tabular-nums text-[#1f1f1f] dark:text-[#faf2e8]">
                  {tStory('stats.batchValue')}
                </p>
                <p className="mt-1 text-xs text-[#666c71] dark:text-[#d2b595]">
                  {tStory('stats.batchLabel')}
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-[#dde1e4] bg-[#eef0f2] dark:border-[#e6c5a3]/14 dark:bg-[#1e1611]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col justify-between gap-10 px-6 py-16 md:flex-row md:items-end md:px-12">
          <div>
            <p className="font-serif text-3xl font-normal tracking-[-0.02em] text-[#1f1f1f] dark:text-[#faf2e8]">
              Zephyrine
            </p>
            <p className="mt-2 max-w-xs text-sm text-[#5f656a] dark:text-[#cbb6a1]">
              {tFooter('newsletterLead')}
            </p>
            {subscribed ? (
              <p className="mt-4 text-sm font-medium text-[#1f1f1f] dark:text-[#f0dec8]">
                {tFooter('subscribed')}
              </p>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="mt-4 flex w-full max-w-sm items-center gap-2"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={tFooter('emailPlaceholder')}
                  aria-label={tFooter('emailAria')}
                  className="h-10 flex-1 rounded-full border border-[#cfd5da] bg-white px-4 text-sm text-[#1f1f1f] placeholder:text-[#868c91] focus:border-[#1f1f1f] focus:outline-none dark:border-[#e6c5a3]/20 dark:bg-[#2c2018] dark:text-[#f6ece1] dark:placeholder:text-[#9c846f] dark:focus:border-[#f0dec8]"
                />
                <button
                  type="submit"
                  className="h-10 rounded-full bg-[#1f1f1f] px-5 text-sm font-medium text-white transition-colors hover:bg-[#343638] dark:bg-[#f0dec8] dark:text-[#221914] dark:hover:bg-[#f7e9d8] whitespace-nowrap shrink-0"
                >
                  {tFooter('join')}
                </button>
              </form>
            )}
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="flex items-center gap-6 text-sm text-[#4f5459] dark:text-[#cbb6a1]">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="transition-colors hover:text-[#1f1f1f] dark:hover:text-[#faf2e8] whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <p className="text-xs text-[#73797f] dark:text-[#a89079]">
              {tFooter('copyright')}
            </p>
          </div>
        </div>
      </footer>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
