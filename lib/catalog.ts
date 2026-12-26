export interface ProductItem {
  id: string;
  name: string;
  category: string;
  price: number;
  summary: string;
  details: string[];
  sizes: string[];
  imagePosition: string;
  imageScale: string;
  swatchHex: string;
  badge?: string;
}

export const HERO_IMAGE_SRC = '/assets/aistudio/hero_zypherinne_76e07d05.jpg';

export const PRODUCTS: ProductItem[] = [
  {
    id: 'blush-cape-dress',
    name: 'Winter Blossom Cape Dress',
    category: 'Signature Dress',
    price: 248,
    summary:
      'Crushed blush-pink velvet yoke draped into sheer pleated tulle with a whisper-soft ruffled hem.',
    details: [
      'Silk-cotton lined velvet shoulder cape',
      'Triple-layer French pleated blush tulle skirt',
      'Concealed mother-of-pearl back buttons',
    ],
    sizes: ['2Y', '3Y', '4Y', '5Y', '6Y'],
    imagePosition: '50% 56%',
    imageScale: 'scale-[2.35]',
    swatchHex: '#e8b6b0',
    badge: 'Hero Piece',
  },
  {
    id: 'butter-silk-bow',
    name: 'Butter Silk Collar Bow',
    category: 'Finishing Ribbon',
    price: 54,
    summary:
      'Hand-tied oversized organza ribbon in pale butter yellow, softly weighted to trail and sway.',
    details: [
      'Translucent Japanese silk organza',
      'Gentle concealed barrette or collar clasp',
      'Rolled couture edges to prevent fraying',
    ],
    sizes: ['One Size'],
    imagePosition: '53% 43%',
    imageScale: 'scale-[4.0]',
    swatchHex: '#efe6b8',
  },
  {
    id: 'pearl-mary-janes',
    name: 'Petal Pearl Mary Janes',
    category: 'Footwear',
    price: 132,
    summary:
      'Soft blush leather flats dotted with satin freshwater pearls and paired with a cushioned sole.',
    details: [
      'Supple vegetable-tanned kidskin upper',
      'Hand-sewn blush seed pearls along vamp',
      'Flexible suede-lined strap with buckle',
    ],
    sizes: ['EU 23', 'EU 24', 'EU 25', 'EU 26', 'EU 27'],
    imagePosition: '50% 91%',
    imageScale: 'scale-[3.5]',
    swatchHex: '#edd0cc',
    badge: 'Limited Run',
  },
];

export const LOOKBOOK_NOTES = [
  {
    id: 'petal-movement',
    index: '01',
    title: 'Cut for Motion',
    caption:
      'Every cape sleeve and gathered tulle pleat is cut on a generous bias so the silhouette responds to even the softest winter breeze.',
    imagePosition: '41% 24%',
    imageScale: 'scale-[2.25]',
  },
  {
    id: 'botanical-palette',
    index: '02',
    title: 'Frosted Botanical Palette',
    caption:
      'Blush ranunculus, warm peach poppy, and pale butter silk soften against muted birch mist and sunlit snow.',
    imagePosition: '66% 31%',
    imageScale: 'scale-[2.1]',
  },
];
