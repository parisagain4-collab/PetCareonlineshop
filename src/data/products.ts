import { productImage } from '../lib/assets'

export type PetType = 'dogs' | 'cats'
export type CategoryId =
  | 'feeding'
  | 'carriers'
  | 'toys'
  | 'litter'
  | 'apparel'
  | 'treats'

export interface ProductVariant {
  name: string
  options: string[]
}

export interface Product {
  id: string
  slug: string
  name: string
  brand: string
  tagline: string
  description: string
  price: number
  compareAt?: number
  rating: number
  reviewCount: number
  images: string[]
  petTypes: PetType[]
  categories: CategoryId[]
  variants?: ProductVariant
  specs: { label: string; value: string }[]
  badges: string[]
  featured?: boolean
  deal?: boolean
  bundle?: boolean
}

export const CATEGORIES: {
  id: CategoryId | 'dogs' | 'cats' | 'deals'
  label: string
  blurb: string
  image: string
}[] = [
  {
    id: 'dogs',
    label: 'Dogs',
    blurb: 'Play, travel, and mealtime gear',
    image: productImage('30-elevated-zorro-raised-bowls-1.jpg'),
  },
  {
    id: 'cats',
    label: 'Cats',
    blurb: 'Bowls, carriers, and cozy knits',
    image: productImage('14-festive-red-reindeer-knit-cat-sweater.jpg'),
  },
  {
    id: 'feeding',
    label: 'Feeding & Bowls',
    blurb: 'Raised, insulated, and gravity sets',
    image: productImage('05-gravity-water-dispenser-cat-ear-1.jpg'),
  },
  {
    id: 'carriers',
    label: 'Carriers & Travel',
    blurb: 'Backpacks and cabin-ready totes',
    image: productImage('01-upaw-cat-carrier-backpack-white.jpg'),
  },
  {
    id: 'toys',
    label: 'Toys',
    blurb: 'Interactive play for busy paws',
    image: productImage('11-smart-core-remote-dog-ball-3.jpg'),
  },
  {
    id: 'litter',
    label: 'Litter & Hygiene',
    blurb: 'Boxes, pads, and odor care',
    image: productImage('20-xl-65cm-semi-enclosed-cat-litter-box.jpg'),
  },
  {
    id: 'apparel',
    label: 'Apparel',
    blurb: 'Holiday knits and party dresses',
    image: productImage('27-holiday-reindeer-sweater-dog.jpg'),
  },
  {
    id: 'treats',
    label: 'Treats',
    blurb: 'Hairball-support cat grass bites',
    image: productImage('24-wellix-salmon-cat-grass-treats.jpg'),
  },
]

export const PRODUCTS: Product[] = [
  {
    id: 'upaw-carrier-backpack',
    slug: 'upaw-whiskerview-carrier-backpack',
    name: 'UPAW WhiskerView Cat Carrier Backpack',
    brand: 'UPAW',
    tagline: 'Bubble window, mesh sides, and a cartoon whisker front.',
    description:
      'A structured Oxford-cloth backpack carrier with a panoramic bubble window, side mesh vents, and a top handle for quick pickups. Wear it on both shoulders for vet visits and weekend walks, or carry it by hand. The polyester lining wipes clean, and the 35 × 35 × 25 cm cabin fits most cats and small dogs up to about 12 lb.',
    price: 42.99,
    compareAt: 54.99,
    rating: 4.8,
    reviewCount: 326,
    images: [
      productImage('01-upaw-cat-carrier-backpack-white.jpg'),
      productImage('03-carrier-slate-grey-front-worn.jpg'),
      productImage('04-breathable-pet-backpack-grey-yellow.jpg'),
      productImage('02-carrier-spec-diagram-blue-grey.jpg'),
    ],
    petTypes: ['cats', 'dogs'],
    categories: ['carriers'],
    variants: { name: 'Color', options: ['Cloud White', 'Slate Grey', 'Sunshine Yellow'] },
    specs: [
      { label: 'Size', value: '35 × 35 × 25 cm' },
      { label: 'Weight', value: '0.55 kg' },
      { label: 'Fabric', value: 'Oxford cloth with polyester lining' },
      { label: 'Carry styles', value: 'Backpack, shoulder, or hand-held' },
    ],
    badges: ['Bestseller', 'Sale'],
    featured: true,
    deal: true,
  },
  {
    id: 'gravity-feeding-station',
    slug: 'mani-hub-cat-ear-gravity-station',
    name: 'Mani Hub Cat-Ear Gravity Feeding Station',
    brand: 'Mani Hub',
    tagline: 'Water bottle plus two tilted stainless bowls on one tray.',
    description:
      'A three-in-one feeding station with a gravity water bottle, a paw-print drinking well, and two elevated cat-ear bowls with stainless inserts. The bottle refills the water dish as your pet drinks, while the raised bowls keep kibble and snacks tidy. Works for cats and small-to-medium dogs who like a shared meal station.',
    price: 36.5,
    compareAt: 44.0,
    rating: 4.7,
    reviewCount: 214,
    images: [
      productImage('05-gravity-water-dispenser-cat-ear-1.jpg'),
      productImage('06-gravity-water-dispenser-cat-ear-2.jpg'),
      productImage('07-gravity-water-dispenser-cat-ear-3.jpg'),
      productImage('08-gravity-water-dispenser-cat-ear-4.jpg'),
    ],
    petTypes: ['cats', 'dogs'],
    categories: ['feeding'],
    variants: { name: 'Finish', options: ['Pearl Grey', 'Soft White'] },
    specs: [
      { label: 'Includes', value: 'Gravity bottle, water well, 2 food bowls, tray' },
      { label: 'Bowls', value: 'Tilted cat-ear shells with stainless inserts' },
      { label: 'Best for', value: 'Cats and small dogs' },
    ],
    badges: ['Bundle favorite', 'Sale'],
    featured: true,
    deal: true,
  },
  {
    id: 'smart-dog-ball',
    slug: 'smart-core-interactive-dog-ball',
    name: 'Smart Core Remote Interactive Dog Ball',
    brand: 'Smart Core',
    tagline: 'Three play modes, remote control, and a washable shell.',
    description:
      'An upgraded interactive ball with a rechargeable smart core, Type-C charging, and a textured blue cover with orange flecks. Switch between Fast, Gentle, and Scroll modes from the included remote. The light-sensing core starts only after the shell is closed, runs quietly, and sleeps after 30 minutes. Suitable for indoor floors, grass, and supervised water play.',
    price: 29.99,
    compareAt: 39.99,
    rating: 4.6,
    reviewCount: 488,
    images: [
      productImage('11-smart-core-remote-dog-ball-3.jpg'),
      productImage('09-smart-core-remote-dog-ball-1.jpg'),
      productImage('10-smart-core-remote-dog-ball-2.jpg'),
      productImage('39-smart-interactive-dog-ball-multi-scene.jpg'),
    ],
    petTypes: ['dogs'],
    categories: ['toys'],
    variants: { name: 'Cover', options: ['Ocean Blue', 'Trail Blue'] },
    specs: [
      { label: 'Modes', value: 'Fast, Gentle, Scroll' },
      { label: 'Charging', value: 'USB Type-C' },
      { label: 'Control', value: 'Remote plus onboard mode switch' },
      { label: 'Auto-off', value: 'Sleeps after 30 minutes idle' },
    ],
    badges: ['Interactive', 'Sale'],
    featured: true,
    deal: true,
  },
  {
    id: 'stainless-litter-box',
    slug: 'semi-enclosed-stainless-litter-box',
    name: 'Semi-Enclosed Stainless Litter Box',
    brand: 'Pet Care Home',
    tagline: 'High sides, front grate, and four calm colorways.',
    description:
      'A semi-enclosed litter box with a stainless interior, tall splash walls, and a low front entry with an orange tracking grate. The open top keeps airflow moving while the sides contain scatter. Optional liner shown in photos. Choose cream, powder blue, slate, or graphite to match the room.',
    price: 34.99,
    rating: 4.5,
    reviewCount: 167,
    images: [productImage('12-stainless-steel-litter-boxes-4-colors.jpg')],
    petTypes: ['cats'],
    categories: ['litter'],
    variants: {
      name: 'Color',
      options: ['Cream', 'Powder Blue', 'Slate Grey', 'Graphite'],
    },
    specs: [
      { label: 'Material', value: 'Stainless steel basin with molded surround' },
      { label: 'Entry', value: 'Low front step with tracking grate' },
      { label: 'Style', value: 'Semi-enclosed, open top' },
    ],
    badges: ['New'],
    featured: true,
  },
  {
    id: 'rope-toy-set',
    slug: 'barkrope-12-piece-cotton-rope-set',
    name: 'BarkRope 12-Piece Cotton Rope Toy Combo',
    brand: 'BarkRope',
    tagline: 'Tugs, knots, loops, and a chew bone in one set.',
    description:
      'A colorful 12-piece cotton rope assortment for tug, fetch, and chew sessions. Includes braided tugs, loop handles, knotted balls, a bone-shaped chew, and a textured dental toy. Cotton fibers help wipe teeth during play. Supervise chewing and replace toys when strands loosen.',
    price: 22.49,
    compareAt: 28.0,
    rating: 4.7,
    reviewCount: 392,
    images: [productImage('13-cotton-rope-dog-toy-12pc-set.jpg')],
    petTypes: ['dogs'],
    categories: ['toys'],
    specs: [
      { label: 'Pieces', value: '12 assorted rope toys' },
      { label: 'Material', value: 'Cotton rope' },
      { label: 'Play styles', value: 'Tug, fetch, chew, dental' },
    ],
    badges: ['Value set', 'Sale'],
    deal: true,
    featured: true,
  },
  {
    id: 'reindeer-cat-sweater',
    slug: 'festive-reindeer-knit-cat-sweater',
    name: 'Festive Red Reindeer Knit Cat Sweater',
    brand: 'Hearth & Whisker',
    tagline: 'A chunky holiday knit with a smiling reindeer face.',
    description:
      'A bright red ribbed sweater with a knitted reindeer portrait, snowflake trim, and a snug turtleneck. Soft enough for indoor lounging and photo days. Measure chest and back length before ordering, and supervise wear around trees and ribbons.',
    price: 18.99,
    rating: 4.8,
    reviewCount: 141,
    images: [productImage('14-festive-red-reindeer-knit-cat-sweater.jpg')],
    petTypes: ['cats'],
    categories: ['apparel'],
    variants: { name: 'Size', options: ['XS', 'S', 'M', 'L'] },
    specs: [
      { label: 'Material', value: 'Soft acrylic knit' },
      { label: 'Care', value: 'Hand wash cold, lay flat' },
      { label: 'Season', value: 'Holiday' },
    ],
    badges: ['Holiday'],
    featured: true,
  },
  {
    id: 'squirrel-projector',
    slug: 'paw-squirrel-projection-play-toy',
    name: 'Paw Squirrel Projection Play Toy',
    brand: 'Paw Play',
    tagline: 'A moving squirrel chase projected across the floor.',
    description:
      'A paw-shaped USB projector that casts a moving squirrel and glowing rings for indoor hunting games. The rotating light keeps cats and small dogs engaged when you are busy. Place it on a stable surface, keep cords out of reach, and give pets a rest after a chase session.',
    price: 24.99,
    compareAt: 31.99,
    rating: 4.4,
    reviewCount: 203,
    images: [
      productImage('15-paw-squirrel-projection-toy-1.jpg'),
      productImage('16-paw-squirrel-projection-toy-2.jpg'),
    ],
    petTypes: ['cats', 'dogs'],
    categories: ['toys'],
    specs: [
      { label: 'Power', value: 'USB powered' },
      { label: 'Play', value: 'Moving projection chase' },
      { label: 'Best for', value: 'Indoor enrichment' },
    ],
    badges: ['Indoor play', 'Sale'],
    deal: true,
  },
  {
    id: 'piaresta-bowl',
    slug: 'piaresta-32oz-insulated-stainless-bowl',
    name: 'Piaresta 32 oz Insulated Stainless Bowl',
    brand: 'Piaresta',
    tagline: 'Double-walled 950 ml bowl with a non-slip silicone base.',
    description:
      'A 32 oz / 950 ml double-walled stainless bowl that helps keep water cooler and wet food fresher. The 18/8 steel interior is BPA-free, the exterior is double-coated, and the base lists capacity and care marks. Cylinder styling comes in painted black-and-white or classic metal finishes.',
    price: 21.99,
    rating: 4.9,
    reviewCount: 278,
    images: [
      productImage('17-piaresta-insulated-stainless-bowl-32oz.jpg'),
      productImage('35-piaresta-32oz-cylinder-bowls-1.jpg'),
      productImage('36-piaresta-32oz-cylinder-bowls-2.jpg'),
    ],
    petTypes: ['dogs', 'cats'],
    categories: ['feeding'],
    variants: {
      name: 'Finish',
      options: ['Black & White', 'Brushed Silver', 'Matte White', 'Matte Black'],
    },
    specs: [
      { label: 'Capacity', value: '32 oz / 950 ml' },
      { label: 'Dimensions', value: '18.3 cm diameter × 6.4 cm height' },
      { label: 'Build', value: '18/8 stainless, double-walled, insulated' },
      { label: 'Base', value: 'Anti-slip silicone' },
    ],
    badges: ['Top rated'],
    featured: true,
  },
  {
    id: 'zorro-bowl-duo',
    slug: 'zorro-elevated-ergonomic-bowl-duo',
    name: 'ZORRO Elevated Ergonomic Bowl Duo',
    brand: 'ZORRO',
    tagline: 'Two raised heights so food and water sit side by side.',
    description:
      'A matching pair of ZORRO elevated stands with removable stainless bowls. One stand sits taller for water or larger dogs; the companion stand is a little lower for food. Side cut-outs make the stands easy to lift, and the wide footprint stays planted during enthusiastic meals.',
    price: 39.99,
    compareAt: 48.0,
    rating: 4.7,
    reviewCount: 156,
    images: [productImage('18-elevated-blue-ergonomic-bowl-duo.jpg')],
    petTypes: ['dogs', 'cats'],
    categories: ['feeding'],
    variants: { name: 'Color', options: ['Sky Blue'] },
    specs: [
      { label: 'Set', value: 'Two elevated stands with stainless bowls' },
      { label: 'Heights', value: 'Staggered duo for food and water' },
      { label: 'Bowls', value: 'Removable stainless inserts' },
    ],
    badges: ['Duo', 'Sale'],
    deal: true,
  },
  {
    id: 'odor-purifier',
    slug: 'active-oxygen-pet-odor-purifier',
    name: 'Active-Oxygen Pet Odor Purifier',
    brand: 'AeroPaw',
    tagline: 'A quiet wall puck that freshens litter corners.',
    description:
      'A compact hexagonal purifier that releases active oxygen near litter boxes and pet beds. The green status light shows it is running, and the low-pitch operation is meant for bedrooms and quiet evenings. Mount it above the box or set it on a nearby shelf. Keep the unit dry and out of chewing reach.',
    price: 27.5,
    compareAt: 34.99,
    rating: 4.5,
    reviewCount: 189,
    images: [
      productImage('23-active-oxygen-pet-odor-purifier-4.jpg'),
      productImage('21-active-oxygen-pet-odor-purifier-2.jpg'),
      productImage('22-active-oxygen-pet-odor-purifier-3.jpg'),
      productImage('19-active-oxygen-pet-odor-purifier-1.jpg'),
    ],
    petTypes: ['cats', 'dogs'],
    categories: ['litter'],
    variants: { name: 'Finish', options: ['Cloud White', 'Soft Sage'] },
    specs: [
      { label: 'Use', value: 'Litter areas, pet rooms, crates' },
      { label: 'Operation', value: 'Low-noise continuous freshening' },
      { label: 'Mount', value: 'Wall or shelf placement' },
    ],
    badges: ['Hygiene', 'Sale'],
    deal: true,
    featured: true,
  },
  {
    id: 'xl-litter-box',
    slug: 'xl-65cm-semi-enclosed-litter-box',
    name: 'XL 65 cm Semi-Enclosed Cat Litter Box',
    brand: 'Pet Care Home',
    tagline: 'A roomy 65 × 38 × 26 cm box with a clear splash hood.',
    description:
      'An extra-large semi-enclosed litter box sized 65 cm long, 38 cm wide, and 26 cm tall. The tinted hood contains scatter while the open front keeps entry easy for bigger cats. Includes a textured ramp mat. Color options shown: blush pink, butter yellow, smoke black, stone grey, and warm cream.',
    price: 31.99,
    rating: 4.6,
    reviewCount: 221,
    images: [productImage('20-xl-65cm-semi-enclosed-cat-litter-box.jpg')],
    petTypes: ['cats'],
    categories: ['litter'],
    variants: {
      name: 'Color',
      options: ['Blush Pink', 'Butter Yellow', 'Smoke Black', 'Stone Grey', 'Warm Cream'],
    },
    specs: [
      { label: 'Size', value: '65 × 38 × 26 cm' },
      { label: 'Includes', value: 'Hooded base and ramp mat' },
      { label: 'Best for', value: 'Adult and large cats' },
    ],
    badges: ['XL'],
    featured: true,
  },
  {
    id: 'wellix-treats',
    slug: 'wellix-salmon-cat-grass-treats',
    name: 'Wellix Salmon Cat Grass Treats',
    brand: 'Wellix',
    tagline: 'Crunchy cat grass bites for hairball and digestive support.',
    description:
      'A 13.69 oz jar of salmon-flavored cat grass treats made for hairball control and digestive support. The recipe lists no artificial preservatives, colors, or flavors. Break larger pieces for training, or offer a few as a daily topper. Store the jar sealed in a cool, dry cupboard.',
    price: 14.39,
    compareAt: 17.99,
    rating: 4.8,
    reviewCount: 512,
    images: [productImage('24-wellix-salmon-cat-grass-treats.jpg')],
    petTypes: ['cats'],
    categories: ['treats'],
    variants: { name: 'Pack', options: ['13.69 oz jar', 'Two-jar bundle'] },
    specs: [
      { label: 'Net weight', value: '13.69 oz (388 g)' },
      { label: 'Flavor', value: 'Salmon' },
      { label: 'Support', value: 'Hairball control and digestive health' },
    ],
    badges: ['20% off', 'Deal'],
    deal: true,
    featured: true,
  },
  {
    id: 'piaresta-underpad',
    slug: 'piaresta-reusable-quilted-under-pad',
    name: 'Piaresta Reusable Quilted Under Pad',
    brand: 'Piaresta',
    tagline: 'A washable, leak-resistant mat for crates, beds, and bowls.',
    description:
      'A multipurpose quilted under pad with a 340 gsm soaking layer, waterproof TPU core, and anti-slip silicone backing. Use it under bowls, in crates, or on furniture. Reinforced edges resist tears, and the pad is machine washable. Designed for everyday accidents and messy drinkers.',
    price: 19.5,
    rating: 4.7,
    reviewCount: 134,
    images: [
      productImage('25-piaresta-reusable-quilted-under-pad-1.jpg'),
      productImage('26-piaresta-reusable-quilted-under-pad-2.jpg'),
    ],
    petTypes: ['dogs', 'cats'],
    categories: ['litter'],
    variants: { name: 'Size', options: ['Medium', 'Large', 'XL'] },
    specs: [
      { label: 'Absorbency', value: 'Up to 340 gsm soaking layer' },
      { label: 'Layers', value: 'Quilted cotton, TPU, anti-slip base' },
      { label: 'Care', value: 'Machine washable' },
    ],
    badges: ['Reusable'],
  },
  {
    id: 'reindeer-dog-sweater',
    slug: 'holiday-reindeer-knit-dog-sweater',
    name: 'Holiday Reindeer Knit Dog Sweater',
    brand: 'Hearth & Whisker',
    tagline: 'A red snowflake knit with a full reindeer motif.',
    description:
      'A cozy red dog sweater with ribbed collar, cuffs, and hem, plus a knitted reindeer and snowflake pattern. Cut for small companion breeds who feel the winter chill on walks and holiday photos. Check chest girth against the size chart and supervise around fireplaces.',
    price: 21.99,
    rating: 4.8,
    reviewCount: 176,
    images: [productImage('27-holiday-reindeer-sweater-dog.jpg')],
    petTypes: ['dogs'],
    categories: ['apparel'],
    variants: { name: 'Size', options: ['XS', 'S', 'M', 'L', 'XL'] },
    specs: [
      { label: 'Material', value: 'Soft holiday knit' },
      { label: 'Fit', value: 'Pullover with ribbed trim' },
      { label: 'Season', value: 'Holiday / winter' },
    ],
    badges: ['Holiday'],
    featured: true,
  },
  {
    id: 'reindeer-dress',
    slug: 'festive-reindeer-plaid-lace-dress',
    name: 'Festive Reindeer Plaid Lace Pet Dress',
    brand: 'Hearth & Whisker',
    tagline: 'Turtleneck bodice, glitter bow, and a lace-trim skirt.',
    description:
      'A party dress with a red turtleneck, appliqué reindeer in a Santa hat, and a layered plaid skirt finished with lace and a teal hem. The oversized bow uses holiday ribbon and snowflake mesh. Best for photos and indoor celebrations. Choose size by chest and length.',
    price: 23.5,
    rating: 4.6,
    reviewCount: 98,
    images: [productImage('28-festive-reindeer-plaid-lace-pet-dress.jpg')],
    petTypes: ['dogs', 'cats'],
    categories: ['apparel'],
    variants: { name: 'Size', options: ['XS', 'S', 'M', 'L'] },
    specs: [
      { label: 'Details', value: 'Turtleneck, bow, lace hem, plaid skirt' },
      { label: 'Occasion', value: 'Holiday photos and parties' },
      { label: 'Care', value: 'Spot clean or gentle hand wash' },
    ],
    badges: ['Holiday'],
  },
  {
    id: 'halloween-sweater',
    slug: 'spooky-pumpkin-halloween-pet-sweater',
    name: 'Spooky Pumpkin Halloween Pet Sweater',
    brand: 'Hearth & Whisker',
    tagline: 'Orange ribbing, jack-o’-lantern knit, and ghost trim.',
    description:
      'A black Halloween sweater with a bold orange pumpkin face, lime vines, and a ghost-print hem. The orange turtleneck and cuffs keep the look playful for small dogs and cats. A fun pick for October walks and costume photos.',
    price: 17.99,
    compareAt: 22.0,
    rating: 4.5,
    reviewCount: 87,
    images: [productImage('29-spooky-pumpkin-halloween-pet-sweater.jpg')],
    petTypes: ['dogs', 'cats'],
    categories: ['apparel'],
    variants: { name: 'Size', options: ['XS', 'S', 'M', 'L'] },
    specs: [
      { label: 'Material', value: 'Soft seasonal knit' },
      { label: 'Motif', value: 'Pumpkin, vines, and ghosts' },
      { label: 'Season', value: 'Halloween' },
    ],
    badges: ['Seasonal', 'Sale'],
    deal: true,
  },
  {
    id: 'zorro-raised-bowl',
    slug: 'zorro-elevated-raised-bowl',
    name: 'ZORRO Elevated Raised Bowl',
    brand: 'ZORRO',
    tagline: 'A single raised stand with a stainless bowl and name plate.',
    description:
      'The everyday ZORRO elevated bowl: a wide, stable stand with side lift cut-outs, a removable stainless insert, and a front name plate. Raising the bowl eases neck strain for many dogs and keeps whiskers happier at mealtime. Colorways include sky blue, lime, mint, and berry.',
    price: 24.99,
    rating: 4.8,
    reviewCount: 341,
    images: [
      productImage('30-elevated-zorro-raised-bowls-1.jpg'),
      productImage('33-elevated-zorro-raised-bowls-4.jpg'),
      productImage('31-elevated-zorro-raised-bowls-2.jpg'),
      productImage('34-elevated-zorro-raised-bowls-5.jpg'),
      productImage('32-elevated-zorro-raised-bowls-3.jpg'),
    ],
    petTypes: ['dogs', 'cats'],
    categories: ['feeding'],
    variants: {
      name: 'Color',
      options: ['Sky Blue', 'Lime', 'Mint', 'Berry'],
    },
    specs: [
      { label: 'Bowl', value: 'Removable stainless insert' },
      { label: 'Stand', value: 'Raised ergonomic base with carry cut-outs' },
      { label: 'Feet', value: 'Anti-slip pads' },
    ],
    badges: ['Bestseller'],
    featured: true,
  },
  {
    id: 'cat-ear-tote',
    slug: 'cat-ear-soft-travel-carrier-tote',
    name: 'Cat-Ear Soft Travel Carrier Tote',
    brand: 'CabinPaw',
    tagline: 'A mesh-sided tote with a cat-ear window and five colorways.',
    description:
      'A lightweight soft carrier with a cat-ear viewing window, side mesh panels, metal vents, and a top handle plus shoulder strap. Easy to stash under a seat or carry through the airport. Color options: khaki, orange, yellow, purple, and pink.',
    price: 33.99,
    compareAt: 41.0,
    rating: 4.6,
    reviewCount: 259,
    images: [
      productImage('38-cat-ear-soft-travel-carrier-tote-2.jpg'),
      productImage('37-cat-ear-soft-travel-carrier-tote-1.jpg'),
    ],
    petTypes: ['cats', 'dogs'],
    categories: ['carriers'],
    variants: {
      name: 'Color',
      options: ['Khaki', 'Orange', 'Yellow', 'Purple', 'Pink'],
    },
    specs: [
      { label: 'Windows', value: 'Cat-ear front window and mesh sides' },
      { label: 'Carry', value: 'Top handle and shoulder strap' },
      { label: 'Best for', value: 'Cats and small dogs' },
    ],
    badges: ['Travel', 'Sale'],
    deal: true,
    featured: true,
  },
  {
    id: 'lavender-bowl',
    slug: 'tilted-lavender-ceramic-cat-ear-bowl',
    name: 'Tilted Lavender Ceramic Cat-Ear Bowl',
    brand: 'WhiskerWare',
    tagline: 'A 9 cm ceramic dish with a bow and a gentle tilt.',
    description:
      'A glossy lavender ceramic bowl with a cat-ear silhouette, a tiny bow, and a three-foot stand. The 11 cm height and 9 cm width suit cats and toy breeds. The tilt brings food forward so whiskers stay clearer of the rim. Hand wash recommended.',
    price: 16.75,
    rating: 4.7,
    reviewCount: 122,
    images: [productImage('40-tilted-lavender-ceramic-cat-ear-bowl.jpg')],
    petTypes: ['cats', 'dogs'],
    categories: ['feeding'],
    variants: { name: 'Color', options: ['Lavender'] },
    specs: [
      { label: 'Height', value: '11 cm' },
      { label: 'Width', value: '9 cm' },
      { label: 'Material', value: 'Glazed ceramic' },
    ],
    badges: ['Cute pick'],
  },
]

export const ALL_PRODUCT_IMAGE_FILES = [
  '01-upaw-cat-carrier-backpack-white.jpg',
  '02-carrier-spec-diagram-blue-grey.jpg',
  '03-carrier-slate-grey-front-worn.jpg',
  '04-breathable-pet-backpack-grey-yellow.jpg',
  '05-gravity-water-dispenser-cat-ear-1.jpg',
  '06-gravity-water-dispenser-cat-ear-2.jpg',
  '07-gravity-water-dispenser-cat-ear-3.jpg',
  '08-gravity-water-dispenser-cat-ear-4.jpg',
  '09-smart-core-remote-dog-ball-1.jpg',
  '10-smart-core-remote-dog-ball-2.jpg',
  '11-smart-core-remote-dog-ball-3.jpg',
  '12-stainless-steel-litter-boxes-4-colors.jpg',
  '13-cotton-rope-dog-toy-12pc-set.jpg',
  '14-festive-red-reindeer-knit-cat-sweater.jpg',
  '15-paw-squirrel-projection-toy-1.jpg',
  '16-paw-squirrel-projection-toy-2.jpg',
  '17-piaresta-insulated-stainless-bowl-32oz.jpg',
  '18-elevated-blue-ergonomic-bowl-duo.jpg',
  '19-active-oxygen-pet-odor-purifier-1.jpg',
  '20-xl-65cm-semi-enclosed-cat-litter-box.jpg',
  '21-active-oxygen-pet-odor-purifier-2.jpg',
  '22-active-oxygen-pet-odor-purifier-3.jpg',
  '23-active-oxygen-pet-odor-purifier-4.jpg',
  '24-wellix-salmon-cat-grass-treats.jpg',
  '25-piaresta-reusable-quilted-under-pad-1.jpg',
  '26-piaresta-reusable-quilted-under-pad-2.jpg',
  '27-holiday-reindeer-sweater-dog.jpg',
  '28-festive-reindeer-plaid-lace-pet-dress.jpg',
  '29-spooky-pumpkin-halloween-pet-sweater.jpg',
  '30-elevated-zorro-raised-bowls-1.jpg',
  '31-elevated-zorro-raised-bowls-2.jpg',
  '32-elevated-zorro-raised-bowls-3.jpg',
  '33-elevated-zorro-raised-bowls-4.jpg',
  '34-elevated-zorro-raised-bowls-5.jpg',
  '35-piaresta-32oz-cylinder-bowls-1.jpg',
  '36-piaresta-32oz-cylinder-bowls-2.jpg',
  '37-cat-ear-soft-travel-carrier-tote-1.jpg',
  '38-cat-ear-soft-travel-carrier-tote-2.jpg',
  '39-smart-interactive-dog-ball-multi-scene.jpg',
  '40-tilted-lavender-ceramic-cat-ear-bowl.jpg',
] as const

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug)
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id)
}

export interface Bundle {
  id: string
  name: string
  blurb: string
  productIds: string[]
  price: number
  compareAt: number
  image: string
}

export const BUNDLES: Bundle[] = [
  {
    id: 'fresh-bowl-bundle',
    name: 'Fresh Bowl Bundle',
    blurb: 'Gravity station, insulated bowl, and the lavender ceramic dish.',
    productIds: ['gravity-feeding-station', 'piaresta-bowl', 'lavender-bowl'],
    price: 67.5,
    compareAt: 75.24,
    image: productImage('06-gravity-water-dispenser-cat-ear-2.jpg'),
  },
  {
    id: 'travel-ready-bundle',
    name: 'Travel Ready Bundle',
    blurb: 'Backpack carrier, cat-ear tote, and a washable under pad.',
    productIds: ['upaw-carrier-backpack', 'cat-ear-tote', 'piaresta-underpad'],
    price: 86.4,
    compareAt: 96.48,
    image: productImage('04-breathable-pet-backpack-grey-yellow.jpg'),
  },
  {
    id: 'holiday-wardrobe-bundle',
    name: 'Holiday Wardrobe Bundle',
    blurb: 'Cat sweater, dog sweater, and the lace party dress.',
    productIds: ['reindeer-cat-sweater', 'reindeer-dog-sweater', 'reindeer-dress'],
    price: 57.9,
    compareAt: 64.48,
    image: productImage('27-holiday-reindeer-sweater-dog.jpg'),
  },
  {
    id: 'play-day-bundle',
    name: 'Play Day Bundle',
    blurb: 'Smart ball, 12-piece rope set, and the squirrel projector.',
    productIds: ['smart-dog-ball', 'rope-toy-set', 'squirrel-projector'],
    price: 69.4,
    compareAt: 77.47,
    image: productImage('39-smart-interactive-dog-ball-multi-scene.jpg'),
  },
]
