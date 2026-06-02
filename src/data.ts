import { Product, FaceShapeRecommendation } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'vpr-408',
    name: 'VPR 408 Geometric Acetate',
    brand: 'PRADA',
    modelCode: 'VPR 408 1AB-1O1',
    price: 18499,
    rating: 4.9,
    reviewsCount: 34,
    description: 'Exquisite Italian craftsmanship defines these geometric frames, sculpted from high-grade polished black acetate. Featuring a bold architectural silhouette with the iconic Prada Runway triangular logo plaque detailing at the temples. Engineered with premium flex hinges for enduring comfort.',
    sizeInfo: ['Standard (51-19-140)', 'Wide (53-19-145)'],
    colorOptions: [
      { name: 'Polished Black', hex: '#111111', imageUrl: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=600' },
      { name: 'Tortoise Havana', hex: '#5c4033', imageUrl: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=600' },
      { name: 'Crystal Honey', hex: '#d2b48c', imageUrl: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=600' }
    ],
    mainImage: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=600',
    galleryImages: [
      'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=600'
    ],
    shape: 'Geometric',
    gender: 'Women',
    type: 'Eyeglasses',
    tags: ['New Arrivals', 'Runway', 'Best Seller'],
    specs: {
      lensWidth: 51,
      bridgeWidth: 19,
      templeLength: 140,
      frameType: 'Full Rim',
      material: 'Premium Acetate'
    },
    reviews: [
      { id: 'rev-1', username: 'Sophia L.', rating: 5, date: 'May 12, 2026', comment: 'Absolutely spectacular. The geometric frames perfectly offset round features. Got endless compliments on my first day wearing them!', recommended: true },
      { id: 'rev-2', username: 'Nicolette T.', rating: 5, date: 'April 28, 2026', comment: 'Prada frames are always top tier but this particular VPR line sits beautifully. Feels weightless yet extremely durable.', recommended: true },
      { id: 'rev-3', username: 'Elena R.', rating: 4.5, date: 'March 15, 2026', comment: 'Fits really well. Selected the Standard sizing. Super chic.', recommended: true }
    ],
    featured: true
  },
  {
    id: 'op-sheldrake',
    name: 'Sheldrake Intellectual Oval',
    brand: 'OLIVER PEOPLES',
    modelCode: 'OV5036S 1003',
    price: 19999,
    rating: 4.8,
    reviewsCount: 22,
    description: 'Inspired by the iconic styling worn by Andy Warhol, the Sheldrake is a timeless design that strikes a balance between intellectual styling and effortless retro flair. Crafted from custom-hued tortoiseshell acetate with signature silver pin detailing.',
    sizeInfo: ['Regular (47-22-145)', 'Large (49-22-150)'],
    colorOptions: [
      { name: 'Cocobolo Tortoise', hex: '#4a2c11', imageUrl: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=600' },
      { name: 'Matte Black', hex: '#1c1c1c', imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600' }
    ],
    mainImage: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=600',
    galleryImages: [
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600'
    ],
    shape: 'Oval',
    gender: 'Unisex',
    type: 'Eyeglasses',
    tags: ['Vintage', 'Classic', 'Craftsmanship'],
    specs: {
      lensWidth: 47,
      bridgeWidth: 22,
      templeLength: 145,
      frameType: 'Full Rim',
      material: 'Custom Acetate'
    },
    reviews: [
      { id: 'rev-4', username: 'Arthur M.', rating: 5, date: 'June 01, 2026', comment: 'The cocobolo pattern is gorgeous under natural light. Fits perfect, classic style that never dates.', recommended: true }
    ],
    featured: true
  },
  {
    id: 'gg-square',
    name: 'GG0396O Oversized Acetate',
    brand: 'GUCCI',
    modelCode: 'GG-0396O-001',
    price: 24999,
    rating: 4.7,
    reviewsCount: 18,
    description: 'Make a stunning, high-fashion statement with these bold oversized square eyeglasses from Gucci. Featuring an extra-thick premium frame edge, gold interlocking GG logo lettering details on the thick temple arms, and an exquisite glossy finish.',
    sizeInfo: ['Over-sized (54-18-140)'],
    colorOptions: [
      { name: 'Glossy Black / Gold', hex: '#0a0a0a', imageUrl: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=600' }
    ],
    mainImage: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=600',
    galleryImages: [
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=600'
    ],
    shape: 'Square',
    gender: 'Women',
    type: 'Eyeglasses',
    tags: ['Runway', 'Oversized', 'Statement'],
    specs: {
      lensWidth: 54,
      bridgeWidth: 18,
      templeLength: 140,
      frameType: 'Full Rim',
      material: 'Hand-polished Acetate'
    },
    reviews: [
      { id: 'rev-5', username: 'Gigi V.', rating: 5, date: 'April 10, 2026', comment: 'Extremely eye-catching. If you love big statement frames, these are absolute perfection.', recommended: true }
    ],
    featured: true
  },
  {
    id: 'ft-aviator',
    name: 'FT5634 Aviator Frame',
    brand: 'TOM FORD',
    modelCode: 'FT5634-B 001',
    price: 21499,
    rating: 4.8,
    reviewsCount: 15,
    description: 'Modern vintage aviator eyeglasses crafted in high-density acetate and polished titanium. Adorned with the signature elegant T metal line plaque wrapping around the hinges to the temples. Features built-in blue-light filter lenses.',
    sizeInfo: ['Standard (53-16-145)', 'Large (55-16-150)'],
    colorOptions: [
      { name: 'Onyx Black', hex: '#111111', imageUrl: 'https://images.unsplash.com/photo-1502764613149-7f1d229fe230?auto=format&fit=crop&q=80&w=600' },
      { name: 'Grey Crystal', hex: '#808080', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600' }
    ],
    mainImage: 'https://images.unsplash.com/photo-1502764613149-7f1d229fe230?auto=format&fit=crop&q=80&w=600',
    galleryImages: [
      'https://images.unsplash.com/photo-1502764613149-7f1d229fe230?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600'
    ],
    shape: 'Aviation',
    gender: 'Men',
    type: 'Eyeglasses',
    tags: ['Aviation', 'Blue-light', 'Sophisticated'],
    specs: {
      lensWidth: 53,
      bridgeWidth: 16,
      templeLength: 145,
      frameType: 'Full Rim',
      material: 'Acetate & Titanium'
    },
    reviews: [
      { id: 'rev-6', username: 'Julian K.', rating: 5, date: 'May 11, 2026', comment: 'Sophisticated style. Very light on the bridge despite the aviator size.', recommended: true }
    ],
    featured: false
  },
  {
    id: 'rb-clubmaster',
    name: 'Clubmaster Classic Optics',
    brand: 'RAY-BAN',
    modelCode: 'RX5154 2000',
    price: 8999,
    rating: 4.6,
    reviewsCount: 162,
    description: 'The Ray-Ban Clubmaster Eyeglasses are retro and timeless. Inspired by the 50s, the unmistakable design of the Clubmaster Optics is worn by intellectuals, creatives, and leaders who shape the future. Beautiful semi-rimless acetate frame with golden metal borders.',
    sizeInfo: ['Small (49-21-140)', 'Standard (51-21-145)'],
    colorOptions: [
      { name: 'Black / Gold Accent', hex: '#000000', imageUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600' }
    ],
    mainImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600',
    galleryImages: [
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600'
    ],
    shape: 'Round',
    gender: 'Unisex',
    type: 'Eyeglasses',
    tags: ['Classic', 'Popular', 'Semi-Rimless'],
    specs: {
      lensWidth: 51,
      bridgeWidth: 21,
      templeLength: 145,
      frameType: 'Semi-Rimless',
      material: 'Acetate / Metal'
    },
    reviews: [
      { id: 'rev-7', username: 'Marcus H.', rating: 4, date: 'January 28, 2026', comment: 'A complete staple of eyewear history. Looks elegant, classic, and sits nicely on my oval face shape.', recommended: true }
    ],
    featured: true
  },
  {
    id: 'sl-cateye',
    name: 'SL M94 Heritage Cat-Eye',
    brand: 'SAINT LAURENT',
    modelCode: 'SL M94-002',
    price: 22999,
    rating: 4.9,
    reviewsCount: 12,
    description: 'This seductive extreme cat-eye (which doubles as a perfect option for heart-shaped outlines) displays the utmost elegance. Crafted in glossy black solid acetate with bold temple features containing the iconic gold-tone YSL Monogram embedded securely.',
    sizeInfo: ['Standard (52-16-140)'],
    colorOptions: [
      { name: 'Glossy Black', hex: '#050505', imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=600' },
      { name: 'Spotted Havana', hex: '#634b35', imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600' }
    ],
    mainImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=600',
    galleryImages: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600'
    ],
    shape: 'Heart',
    gender: 'Women',
    type: 'Sunglasses',
    tags: ['Cat-Eye', 'Luxe', 'Runway'],
    specs: {
      lensWidth: 52,
      bridgeWidth: 16,
      templeLength: 140,
      frameType: 'Full Rim',
      material: 'Acetate'
    },
    reviews: [
      { id: 'rev-8', username: 'Veronique J.', rating: 5, date: 'April 22, 2026', comment: 'Feminine, edgy, outstandingly fashionable. The gold YSL logo is the ultimate finishing touch.', recommended: true }
    ],
    featured: false
  },
  {
    id: 'bv-diamond',
    name: 'BV1122S Hexagonal Rimless',
    brand: 'BOTTEGA VENETA',
    modelCode: 'BV1122S 002',
    price: 26999,
    rating: 4.8,
    reviewsCount: 19,
    description: 'Pure architectural minimalism. These rimless luxury sunglasses showcase delicate gold-plated titanium temples with Bottega Veneta’s distinctive fringed ribbon insignia. The bold diamond shape custom lenses provide 100% UV protection with an anti-glare back coating.',
    sizeInfo: ['Standard (56-15-145)'],
    colorOptions: [
      { name: 'Gold / Forest Tint', hex: '#ffd700', imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600' }
    ],
    mainImage: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600',
    galleryImages: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600'
    ],
    shape: 'Diamond',
    gender: 'Unisex',
    type: 'Sunglasses',
    tags: ['Minimalist', 'Rimless', 'Premium Metal'],
    specs: {
      lensWidth: 56,
      bridgeWidth: 15,
      templeLength: 145,
      frameType: 'Rimless',
      material: 'Plated Titanium'
    },
    reviews: [
      { id: 'rev-9', username: 'Soren A.', rating: 5, date: 'June 01, 2026', comment: 'Insanely lightweight and beautiful design. Bottega never fails with these gold ribbon details.', recommended: true }
    ],
    featured: false
  },
  {
    id: 'rb-wayfarer',
    name: 'Original Wayfarer Classic',
    brand: 'RAY-BAN',
    modelCode: 'RB2140 901',
    price: 9999,
    rating: 4.7,
    reviewsCount: 541,
    description: 'Ray-Ban Original Wayfarer Classics are the most recognizable style in the history of sunglasses. Since its initial design in 1952, Wayfarer Classics gained popularity among celebrities, musicians, artists and those with an impeccable fashion sense. Distinctive square frames deliver a retro cool statement.',
    sizeInfo: ['Standard (50-22-150)', 'Large (54-18-150)'],
    colorOptions: [
      { name: 'Onyx Black / G-15 Green', hex: '#111111', imageUrl: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=600' }
    ],
    mainImage: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=600',
    galleryImages: [
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=600'
    ],
    shape: 'Square',
    gender: 'Unisex',
    type: 'Sunglasses',
    tags: ['Classic', 'Iconic', 'Polarized'],
    specs: {
      lensWidth: 50,
      bridgeWidth: 22,
      templeLength: 150,
      frameType: 'Full Rim',
      material: 'Classic Acetate'
    },
    reviews: [
      { id: 'rev-10', username: 'David K.', rating: 5, date: 'March 02, 2026', comment: 'An absolute absolute icon. Sits perfectly, highly robust and classic.', recommended: true }
    ],
    featured: true
  }
];

export const FACE_SHAPE_RECOMMENDATIONS: Record<string, FaceShapeRecommendation> = {
  Oval: {
    shape: 'Oval',
    characteristics: 'Your face is beautifully balanced, with a slightly rounded jawline and forehead. The width of your forehead is slightly wider than your jaw, and the length of your face is about 1.5 times its width.',
    hairstyles: 'Soft layers, side-swept bangs, textured crops, or long wave structures complement you.',
    recommendedStyles: 'Geometric, Square, Aviator, and Rectangular.',
    recommendedFramesText: 'Most frame styles complement balanced oval proportions. Sculpted geometric contours or sharp squares add structural edge.'
  },
  Round: {
    shape: 'Round',
    characteristics: 'Your facial features are soft and symmetrical. Your cheeks represent the widest part of your visage, with a gentle, rounded chin outline and a soft, open forehead.',
    hairstyles: 'Voluminous pixie cuts, asymmetrical bobs, high fades, or structured shoulder-length cuts look stunning.',
    recommendedStyles: 'Square, Geometric, Rectangular, and Cat-Eye.',
    recommendedFramesText: 'Sharp, angular, and geometric silhouettes create beautiful architectural contrast, instantly elongating and defining soft contours.'
  },
  Square: {
    shape: 'Square',
    characteristics: 'You have a strong, athletic profile defined by a robust jawline, a broad structured forehead, and beautiful chiselled cheekbones. Face width and length are almost equal.',
    hairstyles: 'Long waves, soft textured shags, side parts, or wispy bangs that soften facial corners.',
    recommendedStyles: 'Round, Oval, Aviator, and Semi-Rimless.',
    recommendedFramesText: 'Curved, rounded, or oval frame geometries create beautiful structural softening, balancing strong lines with elegance.'
  },
  Heart: {
    shape: 'Heart',
    characteristics: 'Your face tapers elegantly from a broad, prominent forehead and high cheekbones down to a delicate, pointed, or chiselled narrow chin profile.',
    hairstyles: 'Chin-length bobs, textured shoulder shags, or long layers with side fringes.',
    recommendedStyles: 'Oval, Round, Cat-Eye, and Rimless.',
    recommendedFramesText: 'Frames that are wider at the top like Cat-Eye, or rimless options, emphasize your beautiful cheekbones and narrow chin line.'
  },
  Diamond: {
    shape: 'Diamond',
    characteristics: 'Your cheeks represent the dramatic focal point of your face, tapering beautifully toward a narrow forehead and a precise jawline.',
    hairstyles: 'Sleek bobs, soft bangs, layered mid-length cuts, or textured fringes.',
    recommendedStyles: 'Oval, Round, Semi-Rimless, and Geometric.',
    recommendedFramesText: 'Oval, round, or brow-heavy rimless options frame the eyes and soften high, sharp cheekbones.'
  }
};
