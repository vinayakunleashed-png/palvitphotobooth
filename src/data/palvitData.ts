export interface ServiceItem {
  id: string;
  anchorId?: string;
  name: string;
  bookingValue: string;
  category: 'photo-print' | 'motion-video' | 'interactive-craft';
  categoryLabel: string;
  shortDescription: string;
  imageFile: string;
  directSrc?: string;
  imageAlt: string;
  motionBadge?: string;
  hasStripGallery?: boolean;
}

export type StripCategory =
  | 'Weddings & Sangeet'
  | 'Corporate & Activations'
  | 'Birthdays'
  | 'VIP & Red Carpet';

export interface PhotoStripItem {
  id: string;
  src: string;
  title: string;
  specLabel: string;
  categories: StripCategory[];
  featured: boolean;
  editorialFlatlay?: boolean;
  vipSample?: boolean;
  caption: string;
  alt: string;
}

export interface GalleryPhoto {
  id: string;
  imageFile: string;
  alt: string;
  category: 'Printed Keepsakes & Stage' | 'Weddings & Portraits';
  caption: string;
}

export interface WhyChooseItem {
  number: string;
  key: 'keepsakes' | 'interactive' | 'setup' | 'packages';
  title: string;
  description: string;
}

export const BUSINESS_INFO = {
  brandName: 'Palvit Photobooth',
  tagline: 'Capturing Memories, Creating Moments.',
  logoFile: 'logo.png',
  regions: 'Mumbai, Pune & Goa',
  cities: ['Mumbai', 'Pune', 'Goa', 'Other Destination'],
  phones: ['+91 99708 46767', '+91 83291 39276'],
  whatsappNumber: '919970846767',
  email: 'palvitarts@gmail.com',
  instagramHandle: '@palvit_photobooth',
  instagramUrl: 'https://instagram.com/palvit_photobooth?igshid=8bm5ny3sivsd',
  instagramReelUrl:
    'https://www.instagram.com/reel/DOIL9MTguWy/?igsh=MXZ0aGFpY2dvc2JhNQ==',
  address:
    'Nirvana Beyond by Diamond Nexus Properties, E-Wing, Flat No – 406, Kiwale Rd, Kiwale, Ravet, Pimpri-Chinchwad, Maharashtra 412101',
};

export const MARQUEE_EVENTS = [
  'Weddings',
  'Birthdays',
  'Corporate',
  'Sangeet',
  'Engagements',
  'Brand Activations',
];

/**
 * Hero Collage uses 4 dedicated celebration photos (never duplicated in Services or Gallery).
 */
export const HERO_COLLAGE_FILES = {
  primaryBooth: 'event-gallery-11.jpg',
  eveningCouple: 'event-strip-6.jpeg',
  partyGroup: 'event-3.jpg',
  partyStrip: 'event-hero-1.jpg',
};

/**
 * All 10 curated Photo Strip keepsakes uploaded by Palvit Photobooth (/assets/strips/strip-01..10.jpeg).
 * Accessible inside the Strip Photo Booth 10-photo modal drawer when visitors click Strip Photo Booth.
 */
export const PHOTO_STRIPS: PhotoStripItem[] = [
  {
    id: 'strip-01',
    src: '/assets/strips/strip-01.jpeg',
    title: 'Studio Flash Dual-Strip · Metallic Backdrop',
    specLabel: '4-Pose 2×6 Matte Black Frame',
    categories: ['Weddings & Sangeet'],
    featured: true,
    editorialFlatlay: true,
    caption:
      'Overhead studio camera pairing sharp 4-pose black-bordered strips against shimmer silver tinsel.',
    alt: 'Two custom 4-pose black-bordered wedding photo strips displayed beside a Sony Alpha camera on shimmering silver tinsel backdrop by Palvit Photobooth',
  },
  {
    id: 'strip-02',
    src: '/assets/strips/strip-02.jpeg',
    title: 'Deeya & Mihir · Sangeet Edition',
    specLabel: '3-Pose Emerald Border & Monogram',
    categories: ['Weddings & Sangeet'],
    featured: true,
    editorialFlatlay: true,
    caption:
      'Custom forest-green border matched to wedding stationery with bespoke serif couple typography and event date.',
    alt: 'Three custom forest-green 3-pose wedding photo booth strips monogrammed Deeya & Mihir 06.11.2025 fanned on warm satin fabric',
  },
  {
    id: 'strip-03',
    src: '/assets/strips/strip-03.jpeg',
    title: 'Google · 80s Magic Theme Night',
    specLabel: '3-Pose Dual-Strip Brand Footer',
    categories: ['Corporate & Activations'],
    featured: false,
    caption:
      'Balanced studio lighting for large friend & team groups paired with custom campaign border artwork.',
    alt: 'Google 80s Magic corporate party dual 2x6 photo booth strip with burgundy starry border and retro cinema clapperboard footer',
  },
  {
    id: 'strip-04',
    src: '/assets/strips/strip-04.jpeg',
    title: 'ET Edge Consumer Brands 2026',
    specLabel: '3-Pose Navy & Gold Activation Strip',
    categories: ['Corporate & Activations'],
    featured: false,
    caption:
      'High-contrast award gala step-and-repeat setup with gold corner detailing and event partner emblem.',
    alt: 'ET Edge Best Seller Consumer Brands 2026 navy and gold dual corporate activation photo strip captured in Mumbai',
  },
  {
    id: 'strip-05',
    src: '/assets/strips/strip-05.jpeg',
    title: 'Microsoft IDC · Family Day 2023',
    specLabel: '4-Pose Film-Perforation Layout',
    categories: ['Corporate & Activations'],
    featured: false,
    caption:
      'Cobalt film-perforation border designed for brisk family-day guest queues and instant multi-copy keepsake prints.',
    alt: 'Microsoft IDC Bring Your Family to Work 2023 cobalt blue film-perforation dual photo booth strip by Palvit Photobooth',
  },
  {
    id: 'strip-06',
    src: '/assets/strips/strip-06.jpeg',
    title: 'Private 3rd Birthday · Custom Backdrop',
    specLabel: '3-Pose Themed Border & Celebration',
    categories: ['Birthdays', 'VIP & Red Carpet'],
    featured: false,
    vipSample: true,
    caption:
      'Gentle diffused key lighting paired with playful illustrated backdrop artwork and bold milestone typography.',
    alt: 'Custom 3rd birthday party 3-pose dual photo booth strip featuring illustrated celebration backdrop and crisp studio lighting',
  },
  {
    id: 'strip-07',
    src: '/assets/strips/strip-07.jpeg',
    title: 'Custom Event Strips & Red Carpet Moments — Mumbai',
    specLabel: '3-Pose Espresso Border · Mumbai Showcase',
    categories: ['VIP & Red Carpet'],
    featured: true,
    editorialFlatlay: true,
    vipSample: true,
    caption:
      'Warm espresso border craftsmanship, flattering red-carpet strobe lighting, and custom city date stamp.',
    alt: 'Two espresso-bordered 3-pose VIP event photo strips stamped June 7th 2024 Mumbai India photographed by Palvit Photobooth',
  },
  {
    id: 'strip-08',
    src: '/assets/strips/strip-08.jpeg',
    title: 'Bespoke Botanical Frame · Red Carpet',
    specLabel: '3-Pose Illustrated Dual-Strip Seal',
    categories: ['VIP & Red Carpet'],
    featured: false,
    vipSample: true,
    caption:
      'Custom dark tropical frame illustration and warm studio illumination tailored for intimate evening celebrations.',
    alt: 'Private celebration red carpet dual photo booth strip framed with bespoke dark botanical border artwork dated 28.03.2026',
  },
  {
    id: 'strip-09',
    src: '/assets/strips/strip-09.jpeg',
    title: 'Milestone 19th · Gold Foil & Balloons',
    specLabel: '3-Pose White Film Perforation',
    categories: ['Birthdays'],
    featured: false,
    caption:
      'Clean white perforated film border balancing warm flash reflections across shimmer gold foil curtains.',
    alt: 'Milestone 19th birthday friends celebration dual photo booth strip framed against gold tinsel and heart balloons',
  },
  {
    id: 'strip-10',
    src: '/assets/strips/strip-10.jpeg',
    title: 'Minimalist Studio Portrait · 19th Edition',
    specLabel: '3-Pose Dark-Backdrop Contrast Print',
    categories: ['Birthdays'],
    featured: false,
    caption:
      'Crisp studio softbox exposure against a charcoal drape paired with understated monogram typography.',
    alt: 'Minimalist dark-backdrop studio birthday dual photo booth strip of two friends with clean white film borders',
  },
];

export const CUSTOM_STRIP_SPECS = [
  {
    title: 'Custom Borders & Frames',
    detail: 'Colors, foil-style patterns, and layouts matched to wedding cards or campaign palettes.',
  },
  {
    title: 'Dates & Monograms',
    detail: 'Bespoke couple initials, milestone names, event dates, and city stamps on every strip.',
  },
  {
    title: 'Instant Lab-Grade Prints',
    detail: 'Smudge-proof 2×6 double strips printed in under 12 seconds with matte or gloss finish.',
  },
  {
    title: 'Corporate Branding Overlays',
    detail: 'Dedicated partner crests, hashtags, and QR digital sharing tailored for activations.',
  },
];

/**
 * Unified 9-booth column grid (3x3 desktop): Strip Photo Booth (with clickable 10-photo modal gallery),
 * 360° Photo Booth, Selfie Photo Booth, Magic Mirror, GIF Booth, Light Painting,
 * Word Cloud Photo Booth, HashTag Photo Booth, and Digital Caricature.
 */
export const SERVICES: ServiceItem[] = [
  {
    id: 'strip-photo-booth',
    anchorId: 'booth-photo-strips',
    name: 'Strip Photo Booth',
    bookingValue: 'Strip Photo Booth',
    category: 'photo-print',
    categoryLabel: 'Photo & Print · 10 Real Samples',
    shortDescription:
      'Instant 2×6 vertical photo strips with custom monograms, dates, corporate borders, and studio lighting. Click to browse all 10 strip samples.',
    imageFile: 'strip-01.jpeg',
    directSrc: '/assets/strips/strip-01.jpeg',
    imageAlt:
      'Two custom 4-pose black-bordered wedding photo strips displayed beside a full-frame camera on silver tinsel backdrop by Palvit Strip Photo Booth',
    hasStripGallery: true,
  },
  {
    id: '360-photo-booth',
    anchorId: 'booth-360',
    name: '360° Photo Booth',
    bookingValue: '360 Degree Video Booth',
    category: 'motion-video',
    categoryLabel: '360° & Motion',
    shortDescription:
      'Motorized 360° orbital platform with studio LED tubes capturing slow-motion hero clips, confetti energy, and branded music reels.',
    imageFile: 'event-gallery-6.jpg',
    imageAlt:
      'Guests celebrating inside illuminated LED tube stage lighting at Palvit 360 Photo Booth setup',
    motionBadge: '360° Slow-Mo · LED Ring',
  },
  {
    id: 'selfie-photo-booth',
    anchorId: 'booth-selfie',
    name: 'Selfie Photo Booth',
    bookingValue: 'Selfie Photo Booth',
    category: 'photo-print',
    categoryLabel: 'Photo & Print',
    shortDescription:
      'Open-air studio-lit DSLR selfie kiosk with multi-pose print templates, party props, and instant digital sharing for big groups.',
    imageFile: 'selfie-booth.jpeg',
    imageAlt:
      'Custom 4-pose Baby Shower photo booth template printed on site by Palvit Selfie Photo Booth in Mumbai and Pune',
  },
  {
    id: 'magic-mirror',
    anchorId: 'booth-magic-mirror',
    name: 'Magic Mirror Photo Booth',
    bookingValue: 'Magic Mirror',
    category: 'photo-print',
    categoryLabel: 'Photo & Print',
    shortDescription:
      'Full-length illuminated touchscreen mirror guiding guests with interactive animations, fingertip signing, and instant glossy prints.',
    imageFile: 'magic-mirror.jpg',
    imageAlt:
      'Guest interacting with illuminated touchscreen Magic Mirror Photo Booth rental for weddings and corporate parties',
  },
  {
    id: 'gif-booth',
    name: 'GIF Booth',
    bookingValue: 'GIF Booth',
    category: 'motion-video',
    categoryLabel: '360° & Motion',
    shortDescription:
      'Rapid-burst animated GIF capture with oversized party props and custom overlays ready for instant social sharing.',
    imageFile: 'gif-photo-booth.gif',
    imageAlt:
      'Animated GIF Photo Booth burst sequence featuring guests wearing oversized sunglasses and fun party props',
  },
  {
    id: 'light-painting',
    name: 'Light Painting',
    bookingValue: 'Light Painting',
    category: 'interactive-craft',
    categoryLabel: 'Interactive & Craft',
    shortDescription:
      'Dark-enclosure long-exposure photography where guests draw glowing light trails and luminous shapes live inside the frame.',
    imageFile: 'light-painting.jpg',
    imageAlt:
      'Guest smiling inside glowing pink neon light trail at Palvit Light Painting Photo Booth experience',
  },
  {
    id: 'word-cloud-photo-booth',
    name: 'Word Cloud Photo Booth',
    bookingValue: 'Word Cloud Photo Booth',
    category: 'interactive-craft',
    categoryLabel: 'Interactive & Craft',
    shortDescription:
      'Transforms guest portraits into expressive typographic word-cloud artwork built around meaningful wedding or brand keywords.',
    imageFile: 'word-cloud-booth.png',
    imageAlt:
      'Side-by-side portrait and custom typographic Word Cloud Photo Booth keepsake print by Palvit Photobooth',
  },
  {
    id: 'hashtag-photo-booth',
    name: 'HashTag Photo Booth',
    bookingValue: 'HashTag Photo Booth',
    category: 'photo-print',
    categoryLabel: 'Photo & Print',
    shortDescription:
      'Turns event social hashtags into instant printed keepsakes and live photo feeds during weddings, sangeets, and launches.',
    imageFile: 'hashtag-booth.jpg',
    imageAlt:
      'Custom HashTag Photo Booth prop signs kit for wedding, graduation, and brand activation social sharing',
  },
  {
    id: 'digital-caricature',
    name: 'Digital Caricature',
    bookingValue: 'Digital Caricature',
    category: 'interactive-craft',
    categoryLabel: 'Interactive & Craft',
    shortDescription:
      'Live digital portrait illustration station with mirrored screen display and instant branded guest souvenir prints.',
    imageFile: 'digital-caricature.jpg',
    imageAlt:
      'Live Digital Caricature artist drawing couple portraits on display monitor easel at wedding reception',
  },
];

export const CUSTOM_BOOTH_REQUESTS = [
  'Boomerang Booth',
  'Virtual Photo Booth',
  'Digital Mosaic',
  'Live Streaming of Events',
  'Green Screen / Chroma',
  '180 Degree Freeze',
  'Anti Gravity',
  'Bobble Head Activity',
  'Magazine Photo Booth',
  'Wax Hand',
  'VR Games on Rent',
];

/**
 * Animated Masonry Gallery renders the 13 unique unretouched celebration photos
 * (zero overlap with Hero, Services grid, or the 10-photo Strip Modal).
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    imageFile: 'event-2.jpg',
    alt: 'Delfingen Foundation 10 Years Anniversary branded corporate event photo strip with novelty glasses props',
    category: 'Printed Keepsakes & Stage',
    caption: 'Delfingen Foundation · Branded Corporate Strip',
  },
  {
    id: 'g2',
    imageFile: 'event-strip-1.jpeg',
    alt: 'Golden-hour sunset silhouette portrait of wedding couple lifting against warm orange sky in Goa',
    category: 'Weddings & Portraits',
    caption: 'Golden Hour Sunset Couple Silhouette',
  },
  {
    id: 'g3',
    imageFile: 'event-4.jpg',
    alt: 'Diwali Milan custom watercolor-framed guest print keepsake designed by Palvit Photobooth',
    category: 'Printed Keepsakes & Stage',
    caption: 'Diwali Milan · Custom Digital Frame Print',
  },
  {
    id: 'g4',
    imageFile: 'event-gallery-10.jpg',
    alt: 'High-contrast monochrome architectural hallway wedding portrait by Palvit Photobooth team',
    category: 'Weddings & Portraits',
    caption: 'Architectural Monochrome Portrait',
  },
  {
    id: 'g5',
    imageFile: 'event-gallery-12.jpg',
    alt: 'Digital watercolor caricature portrait keepsake of mother and daughter printed live at event',
    category: 'Printed Keepsakes & Stage',
    caption: 'Watercolor Digital Portrait Keepsake',
  },
  {
    id: 'g6',
    imageFile: 'event-strip-3.jpeg',
    alt: 'Live stage performer captured under blue spotlights at campus and corporate gala',
    category: 'Printed Keepsakes & Stage',
    caption: 'Live Stage & Campus Event Coverage',
  },
  {
    id: 'g7',
    imageFile: 'event-strip-5.jpeg',
    alt: 'Couple smiling under warm sunlit garden trees during pre-wedding celebration session in Pune',
    category: 'Weddings & Portraits',
    caption: 'Sunlit Garden Couple Session',
  },
  {
    id: 'g8',
    imageFile: 'event-gallery-8.jpg',
    alt: 'Children gathered around colourful seventh birthday cake photographed during family celebration',
    category: 'Printed Keepsakes & Stage',
    caption: 'Milestone Birthday Party Celebration',
  },
  {
    id: 'g9',
    imageFile: 'event-strip-2.jpeg',
    alt: 'Twilight couple silhouette portrait standing against magenta dusk sky at destination wedding',
    category: 'Weddings & Portraits',
    caption: 'Twilight Horizon Couple Portrait',
  },
  {
    id: 'g10',
    imageFile: 'event-strip-4.jpeg',
    alt: 'Evening concert stage performer captured under vibrant spotlights at Mumbai live event',
    category: 'Printed Keepsakes & Stage',
    caption: 'Evening Concert Stage Coverage',
  },
  {
    id: 'g11',
    imageFile: 'event-gallery-7.jpg',
    alt: 'Natural light outdoor editorial portrait framed along tree-lined garden walkway',
    category: 'Weddings & Portraits',
    caption: 'Outdoor Natural-Light Portrait',
  },
  {
    id: 'g12',
    imageFile: 'event-gallery-5.jpg',
    alt: 'Wedding guest signing ceremonial guestbook beside traditional orange marigold garlands',
    category: 'Printed Keepsakes & Stage',
    caption: 'Traditional Ceremony Guestbook Moments',
  },
  {
    id: 'g13',
    imageFile: 'event-gallery-9.jpg',
    alt: 'Smiling celebration guest seated beside floral bouquet and festive marigold drapes',
    category: 'Printed Keepsakes & Stage',
    caption: 'Ceremony Reception Highlights',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    key: 'keepsakes',
    title: 'Tangible Keepsakes',
    description:
      'Every guest leaves with physical photo strips, custom branded prints, watercolor caricatures, or themed keepsakes alongside instant digital copies.',
  },
  {
    number: '02',
    key: 'interactive',
    title: 'Interactive Experiences',
    description:
      'From touch-interactive Magic Mirrors and 360° stages to Photo Strips, GIF bursts, and Light Painting, booths break the ice across every age group.',
  },
  {
    number: '03',
    key: 'setup',
    title: 'On-Time Setup',
    description:
      'Trained attendants handle transport, studio lighting calibration, prop styling, and smooth teardown across Mumbai, Pune, and Goa.',
  },
  {
    number: '04',
    key: 'packages',
    title: 'Flexible Packages',
    description:
      'Single-booth birthday rentals, multi-day wedding schedules, or custom-branded corporate activations tailored cleanly to your event window.',
  },
];
