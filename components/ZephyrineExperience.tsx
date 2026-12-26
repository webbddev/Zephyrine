'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Menu, ShoppingBag, X } from 'lucide-react';
import {
  HERO_IMAGE_SRC,
  LOOKBOOK_NOTES,
  PRODUCTS,
  type ProductItem,
} from '@/lib/catalog';
import { ZephyrineHeroCanvas } from '@/components/ZephyrineHeroCanvas';
import { CartDrawer, type CartEntry } from '@/components/CartDrawer';

const NAV_LINKS = [
  { label: 'Shop', href: '#shop' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Our Story', href: '#our-story' },
];

export function ZephyrineExperience() {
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
    <div className="min-h-screen bg-[#f4f5f6] text-[#1f1f1f]">
      {/* Fixed 3-zone translucent frosted top navigation */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#e9ecef]/85 backdrop-blur-md border-b border-[#d5dade]/80'
            : 'bg-[#e5e8eb]/45 backdrop-blur-sm border-b border-white/25'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-[78px] w-full max-w-[1440px] items-center justify-between gap-8 px-6 md:px-12">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-serif text-[clamp(1.65rem,2.4vw,2.2rem)] font-normal leading-none tracking-[-0.02em] text-[#1f1f1f] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f1f1f]"
          >
            Zephyrine
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-10"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="relative text-[15px] font-normal tracking-[0.01em] text-[#1f1f1f] whitespace-nowrap shrink-0 transition-opacity hover:opacity-70 after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[#1f1f1f] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f1f1f]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary Cart action (+ mobile menu toggle) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping bag${totalCount > 0 ? `, ${totalCount} items` : ''}`}
              className="inline-flex h-10 items-center gap-2 text-[15px] font-normal text-[#1f1f1f] whitespace-nowrap shrink-0 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f1f1f]"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.45} />
              <span>Cart</span>
              {totalCount > 0 && (
                <span className="tabular-nums text-xs font-medium text-[#1f1f1f]">
                  ({totalCount})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full text-[#1f1f1f] transition-colors hover:bg-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f1f1f]"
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
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#e8ebee]/95 px-6 py-6 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-3xl font-normal tracking-[-0.02em] text-[#1f1f1f]">
                Zephyrine
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full text-[#1f1f1f] hover:bg-white/50"
              >
                <X className="h-6 w-6" strokeWidth={1.4} />
              </button>
            </div>

            <nav className="flex flex-col gap-6" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, idx) => (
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
                  className="font-serif text-4xl font-normal text-[#1f1f1f]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <p className="text-xs text-[#575c61]">Winter Garden Couture</p>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="top">
        {/* Full-bleed animated Zephyrine hero matching the reference composition */}
        <section
          aria-label="Zephyrine Winter Garden Hero"
          className="relative h-[100svh] min-h-[580px] w-full overflow-hidden bg-[#cfd4d8]"
        >
          <h1 className="sr-only">
            Zephyrine — Winter Garden Couture with gently swaying blossoms and blush tulle cape dress
          </h1>

          <ZephyrineHeroCanvas />

          {/* Subtle frosted feather right below header line for seamless mist continuity */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[14%] bg-gradient-to-b from-[#e4e7ea]/35 via-[#e4e7ea]/10 to-transparent"
          />

          {/* Bottom-left frosted blush pill CTA matching reference placement */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            onClick={() => scrollToSection('#shop')}
            className="absolute bottom-7 left-6 z-20 inline-flex h-11 min-w-[144px] items-center justify-center rounded-full border border-white/80 bg-[#f2e8e5]/88 px-8 text-[15px] font-normal tracking-[0.01em] text-[#1f1f1f] shadow-[0_6px_22px_rgba(31,31,31,0.08)] backdrop-blur-md transition-all duration-200 hover:scale-[1.03] hover:bg-[#f7f0ee] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f1f1f] md:bottom-11 md:left-14 md:min-w-[158px]"
          >
            Discover
          </motion.button>
        </section>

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
            className="mb-14 flex flex-col justify-between gap-4 border-b border-[#dde1e4] pb-8 md:flex-row md:items-end"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.08em] text-[#666c71]">
                Winter Collection
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#1f1f1f]">
                The Winter Garden Edit
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#575c61]">
              Three heirloom silhouettes featured in the Zephyrine winter
              portrait — cut in blush velvet, pleated silk tulle, and pale
              butter organza.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {PRODUCTS.map((product, index) => {
              const selectedSize = selectedSizes[product.id] ?? product.sizes[0];
              const isAdded = addedFeedback === product.id;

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
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#e7eaed]">
                    <img
                      src={HERO_IMAGE_SRC}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: product.imagePosition }}
                      className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${product.imageScale}`}
                    />
                  </div>

                  <div className="mt-5 flex flex-1 flex-col">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-xs text-[#666c71]">
                        {product.category}
                        {product.badge ? ` · ${product.badge}` : ''}
                      </span>
                      <span className="text-[15px] font-medium tabular-nums text-[#1f1f1f]">
                        ${product.price}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-serif text-xl font-medium text-[#1f1f1f]">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#575c61]">
                      {product.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-1.5">
                      {product.sizes.map((size) => {
                        const active = selectedSize === size;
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
                                ? 'bg-[#1f1f1f] text-white'
                                : 'bg-[#e9ecef] text-[#3d4145] hover:bg-[#dce1e5]'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#1f1f1f] text-sm font-medium text-[#1f1f1f] transition-colors duration-200 hover:bg-[#1f1f1f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f1f1f]"
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4" strokeWidth={1.8} />
                          Added to Cart
                        </>
                      ) : (
                        'Add to Cart'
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
          className="border-y border-[#e2e5e7] bg-[#edf0f2]/75 py-24 md:py-28"
        >
          <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="mb-14 max-w-xl"
            >
              <p className="text-xs font-medium tracking-[0.08em] text-[#666c71]">
                Lookbook
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#1f1f1f]">
                Studies in Soft Movement
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              {LOOKBOOK_NOTES.map((item, idx) => (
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
                  <div className="aspect-[16/11] w-full overflow-hidden rounded-xl bg-[#dce0e4]">
                    <img
                      src={HERO_IMAGE_SRC}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: item.imagePosition }}
                      className={`h-full w-full object-cover ${item.imageScale}`}
                    />
                  </div>
                  <figcaption className="mt-5">
                    <span className="text-xs tabular-nums text-[#666c71]">
                      {item.index}. {item.title}
                    </span>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#4f5459]">
                      {item.caption}
                    </p>
                  </figcaption>
                </motion.figure>
              ))}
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
            className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#dfe3e7]"
          >
            <img
              src={HERO_IMAGE_SRC}
              alt="Zephyrine atelier winter garden detail"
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
            <p className="text-xs font-medium tracking-[0.08em] text-[#666c71]">
              Our Story
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#1f1f1f]">
              Crafted for Wonder and Still Air
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#4f5459]">
              Named after the gentle west wind, Zephyrine creates heirloom
              children’s pieces that drift with laughter rather than weight.
              Each velvet yoke, sheer pleated skirt, and butter-silk ribbon is
              finished in small batches designed to be worn, twirled in, and
              passed down.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-[#dde1e4] pt-6">
              <div>
                <p className="font-serif text-2xl tabular-nums text-[#1f1f1f]">
                  3
                </p>
                <p className="mt-1 text-xs text-[#666c71]">Tulle Layers</p>
              </div>
              <div>
                <p className="font-serif text-2xl tabular-nums text-[#1f1f1f]">
                  100%
                </p>
                <p className="mt-1 text-xs text-[#666c71]">Silk Organza</p>
              </div>
              <div>
                <p className="font-serif text-2xl tabular-nums text-[#1f1f1f]">
                  Small
                </p>
                <p className="mt-1 text-xs text-[#666c71]">Batch Runs</p>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-[#dde1e4] bg-[#eef0f2]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col justify-between gap-10 px-6 py-16 md:flex-row md:items-end md:px-12">
          <div>
            <p className="font-serif text-3xl font-normal tracking-[-0.02em] text-[#1f1f1f]">
              Zephyrine
            </p>
            <p className="mt-2 max-w-xs text-sm text-[#5f656a]">
              Seasonal notes when new winter garden pieces are released.
            </p>
            {subscribed ? (
              <p className="mt-4 text-sm font-medium text-[#1f1f1f]">
                Thank you — you are on the atelier list.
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
                  placeholder="Email address"
                  aria-label="Email address"
                  className="h-10 flex-1 rounded-full border border-[#cfd5da] bg-white px-4 text-sm text-[#1f1f1f] placeholder:text-[#868c91] focus:border-[#1f1f1f] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-10 rounded-full bg-[#1f1f1f] px-5 text-sm font-medium text-white transition-colors hover:bg-[#343638] whitespace-nowrap shrink-0"
                >
                  Join
                </button>
              </form>
            )}
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="flex items-center gap-6 text-sm text-[#4f5459]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="transition-colors hover:text-[#1f1f1f] whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <p className="text-xs text-[#73797f]">
              © 2026 Zephyrine. All rights reserved.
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
