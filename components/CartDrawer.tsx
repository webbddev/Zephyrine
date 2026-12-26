'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { HERO_IMAGE_SRC, type ProductItem } from '@/lib/catalog';

export interface CartEntry {
  product: ProductItem;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartEntry[];
  onUpdateQty: (id: string, size: string, delta: number) => void;
  onRemove: (id: string, size: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  const t = useTranslations('cart');
  const tProducts = useTranslations('products');
  const tShop = useTranslations('shop');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleClose = () => {
    setOrderPlaced(false);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOrderPlaced(false);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const subtotal = items.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0
  );

  const handleCheckout = () => {
    setOrderPlaced(true);
    onClearCart();
  };

  const formatSize = (size: string) =>
    size === 'One Size' ? tShop('oneSize') : size;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={t('dialogAria')}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#1f1f1f]/35 dark:bg-[#160f0b]/68 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-full w-full max-w-md flex-col bg-[#f7f7f6] text-[#1f1f1f] dark:bg-[#261c15] dark:text-[#f6ece1] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#e2e5e7] dark:border-[#e6c5a3]/14 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag
                  className="h-4 w-4 text-[#1f1f1f] dark:text-[#f6ece1]"
                  strokeWidth={1.6}
                />
                <h2 className="font-serif text-xl font-normal tracking-tight">
                  {t('title')}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label={t('closeAria')}
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#4a4e52] transition-colors hover:bg-[#e9ecef] hover:text-[#1f1f1f] dark:text-[#cbb6a1] dark:hover:bg-[#e6c5a3]/12 dark:hover:text-[#faf2e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f1f1f] dark:focus-visible:outline-[#f0dec8]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {orderPlaced ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#e8d5d2] text-[#1f1f1f] dark:bg-[#704d33] dark:text-[#faf2e8]">
                    <Check className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-2xl font-normal text-[#1f1f1f] dark:text-[#faf2e8]">
                    {t('orderConfirmedTitle')}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#52565a] dark:text-[#cbb6a1]">
                    {t('orderConfirmedBody')}
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-8 rounded-full border border-[#1f1f1f] px-7 py-2.5 text-sm font-medium text-[#1f1f1f] transition-colors hover:bg-[#1f1f1f] hover:text-white dark:border-[#e6c5a3]/75 dark:text-[#f6ece1] dark:hover:bg-[#f0dec8] dark:hover:text-[#221914]"
                  >
                    {t('continueExploring')}
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif text-xl text-[#1f1f1f] dark:text-[#faf2e8]">
                    {t('emptyTitle')}
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#5a5f64] dark:text-[#cbb6a1]">
                    {t('emptyBody')}
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 rounded-full border border-[#cfd4d8] px-6 py-2.5 text-sm font-medium text-[#1f1f1f] transition-colors hover:border-[#1f1f1f] dark:border-[#e6c5a3]/28 dark:text-[#f6ece1] dark:hover:border-[#f0dec8]"
                  >
                    {t('browseCollection')}
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#e4e7e9] dark:divide-[#e6c5a3]/14">
                  {items.map((entry) => {
                    const productName = tProducts(`${entry.product.id}.name`);
                    const productCategory = tProducts(
                      `${entry.product.id}.category`
                    );
                    return (
                      <li
                        key={`${entry.product.id}-${entry.size}`}
                        className="flex gap-4 py-5 first:pt-0"
                      >
                        <div className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-[#e6e9ec] dark:bg-[#38291f]">
                          <img
                            src={HERO_IMAGE_SRC}
                            alt={productName}
                            referrerPolicy="no-referrer"
                            style={{ objectPosition: entry.product.imagePosition }}
                            className={`h-full w-full object-cover ${entry.product.imageScale}`}
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="font-serif text-base font-medium leading-snug text-[#1f1f1f] dark:text-[#faf2e8]">
                                {productName}
                              </h3>
                              <p className="mt-0.5 text-xs text-[#61666b] dark:text-[#d2b595]">
                                {productCategory} ·{' '}
                                {t('sizeLabel', { size: formatSize(entry.size) })}
                              </p>
                            </div>
                            <span className="text-sm font-medium tabular-nums text-[#1f1f1f] dark:text-[#f6ece1]">
                              ${entry.product.price * entry.quantity}
                            </span>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#d6dbdf] bg-white dark:border-[#e6c5a3]/20 dark:bg-[#32251c]">
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQty(entry.product.id, entry.size, -1)
                                }
                                aria-label={t('decreaseQty', { name: productName })}
                                className="flex h-8 w-8 items-center justify-center text-[#4a4e52] transition-colors hover:text-[#1f1f1f] dark:text-[#cbb6a1] dark:hover:text-[#faf2e8]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-6 text-center text-xs font-medium tabular-nums">
                                {entry.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQty(entry.product.id, entry.size, 1)
                                }
                                aria-label={t('increaseQty', { name: productName })}
                                className="flex h-8 w-8 items-center justify-center text-[#4a4e52] transition-colors hover:text-[#1f1f1f] dark:text-[#cbb6a1] dark:hover:text-[#faf2e8]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemove(entry.product.id, entry.size)}
                              aria-label={t('removeItem', { name: productName })}
                              className="flex h-8 w-8 items-center justify-center rounded-full text-[#6f757a] transition-colors hover:bg-[#e9ecef] hover:text-[#1f1f1f] dark:text-[#bda690] dark:hover:bg-[#e6c5a3]/12 dark:hover:text-[#faf2e8]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#e2e5e7] bg-white/80 dark:border-[#e6c5a3]/14 dark:bg-[#1e1611]/92 px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5a5f64] dark:text-[#cbb6a1]">
                    {t('subtotal')}
                  </span>
                  <span className="text-base font-medium tabular-nums text-[#1f1f1f] dark:text-[#faf2e8]">
                    ${subtotal}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#6f757a] dark:text-[#bda690]">
                  {t('shippingNote')}
                </p>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="mt-4 w-full rounded-full bg-[#1f1f1f] py-3 text-sm font-medium text-white transition-colors hover:bg-[#343638] dark:bg-[#f0dec8] dark:text-[#221914] dark:hover:bg-[#f7e9d8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f1f1f] dark:focus-visible:outline-[#f0dec8]"
                >
                  {t('completeOrder')}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
