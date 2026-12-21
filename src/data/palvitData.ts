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
  containPreview?: boolean;
  imageAlt: string;
  motionBadge?: string;
  hasStripGallery?: boolean;
  badge?: string;
  mediaType?: 'image' | 'video' | 'spotlight';
  videoSrc?: string;
  externalUrl?: string;
  externalLabel?: string;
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

export type GalleryCategory =
  | 'AI Art & Branded Prints'
  | 'Fridge Magnets'
  | 'Instax Camera'
  | 'Magnetic Strips'
  | 'Printed Keepsakes & Stage'
  | 'Weddings & Portraits';

export interface GalleryPhoto {
  id: string;
  imageFile: string;
  directSrc?: string;
  mediaType?: 'image' | 'video';
  videoSrc?: string;
  alt: string;
  category: GalleryCategory;
  caption: string;
  badge?: string;
  isBrandedPrint?: boolean;
  containFrame?: boolean;
  width?: number;
  height?: number;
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
  glambotReelUrl:
    'https://www.instagram.com/reel/DWjcKRmgmvN/?avpt=MXM4dmcxaXQ4ZHkxaw==',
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

export const TRUSTED_CLIENTS = [
  'Tata Power',
  'Max Life Insurance',
  'Mahanagar Gas',
  'Zee Marathi',
  'Frames Production',
  'Souvenir',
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
 * Unified 10-booth column grid: Strip Photo Booth (with clickable 10-photo modal gallery),
 * 360° Photo Booth, Selfie Photo Booth, Magic Mirror, AI Art / Digital Painting Booth,
 * GIF Booth, Light Painting, Word Cloud Photo Booth, HashTag Photo Booth, and Digital Caricature.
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
    id: 'ai-art-digital-painting',
    anchorId: 'booth-ai-art',
    name: 'AI Art / Digital Painting Booth',
    bookingValue: 'AI Art / Digital Painting Booth',
    category: 'interactive-craft',
    categoryLabel: 'AI Art & Branded Prints',
    shortDescription:
      'Instant watercolor and smoke-art digital portraits printed inside custom-branded corporate, TV production, and milestone event frames.',
    imageFile: 'ai-art-tata-power-christmas-2024.jpeg',
    directSrc: '/images/ai-art-tata-power-christmas-2024.jpeg',
    containPreview: true,
    imageAlt:
      'AI art watercolor smoke portrait photo booth branded print for Tata Power Christmas 2024 corporate event by Palvit Photobooth',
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
  {
    id: 'fridge-magnet-booth',
    anchorId: 'booth-fridge-magnet',
    name: 'Fridge Magnet Booth',
    bookingValue: 'Fridge Magnet Booth',
    category: 'photo-print',
    categoryLabel: 'Photo & Print',
    badge: 'NEW',
    mediaType: 'video',
    videoSrc: '/videos/fridge-magnet-booth-press.mp4',
    shortDescription:
      'Instant custom fridge magnet prints press-sealed live on site—durable souvenir keepsakes guests proudly take home from weddings and brand events.',
    imageFile: 'fridge-magnet-booth-press.mp4',
    imageAlt:
      'Fridge Magnet Booth press machine sealing instant custom photo magnet keepsake at Palvit Photobooth event',
  },
  {
    id: 'instax-camera-booth',
    anchorId: 'booth-instax-camera',
    name: 'Instax Camera Booth',
    bookingValue: 'Instax Camera Booth',
    category: 'photo-print',
    categoryLabel: 'Photo & Print',
    badge: 'WEDDING HIT',
    mediaType: 'image',
    shortDescription:
      'Instant retro Polaroid and Instax prints styled with hanging display stands for weddings, VIP parties, and warm family celebrations.',
    imageFile: 'instax-mini-9-camera.jpeg',
    directSrc: '/images/instax-mini-9-camera.jpeg',
    imageAlt:
      'Blue Fujifilm Instax Mini 9 instant camera used by Palvit Photobooth for retro Polaroid prints at weddings and VIP events',
  },
  {
    id: 'acrylic-magnetic-strip-booth',
    anchorId: 'booth-acrylic-strips',
    name: 'Acrylic Magnetic Strip Booth',
    bookingValue: 'Acrylic Magnetic Strip Booth',
    category: 'photo-print',
    categoryLabel: 'Photo & Print',
    badge: 'CORPORATE FAVORITE',
    mediaType: 'video',
    videoSrc: '/videos/acrylic-strip-godaddy-gather-up.mp4',
    shortDescription:
      'Thick, crystal-clear acrylic photo strips mounted with strong rear magnets and custom-branded for luxury weddings and corporate offsites.',
    imageFile: 'acrylic-strip-godaddy-gather-up.mp4',
    imageAlt:
      'Custom-branded GoDaddy Gather UP acrylic magnetic photo strip printed by Palvit Photobooth in Mumbai, Pune and Goa',
  },
  {
    id: 'glambot',
    anchorId: 'booth-glambot',
    name: 'Glambot',
    bookingValue: 'Glambot',
    category: 'motion-video',
    categoryLabel: '360° & Motion',
    badge: 'VIP EXPERIENCE',
    mediaType: 'spotlight',
    externalUrl: BUSINESS_INFO.glambotReelUrl,
    externalLabel: 'Watch Glambot Reel on Instagram',
    shortDescription:
      'High-speed robotic cinema arm capturing dramatic red-carpet slow-motion glam portraits tailored for black-tie galas, sangeets, and VIP launches.',
    imageFile: 'event-gallery-6.jpg',
    imageAlt:
      'Palvit Photobooth Glambot high-speed slow-motion robotic camera experience for VIP weddings and red-carpet galas in Mumbai',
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

export interface InstaxShowcaseItem {
  id: string;
  src: string;
  title: string;
  label: string;
  alt: string;
  contain?: boolean;
  aspectClass: string;
}

export const INSTAX_SHOWCASE_ITEMS: InstaxShowcaseItem[] = [
  {
    id: 'instax-wedding-stand',
    src: '/images/instax-wedding-display-stand.jpeg',
    title: 'Wedding Hanging Display Stand',
    label: 'Reception Feature',
    alt: 'Wedding Instax hanging display stand decorated beside a large couple portrait with live guest instant prints',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'instax-event-collection',
    src: '/images/instax-event-print-collection.jpeg',
    title: 'Event Instant Print Collection',
    label: 'Live Event Keepsakes',
    alt: 'Collection of seven retro Instax and Polaroid instant prints captured at an upscale evening celebration by Palvit Photobooth',
    contain: true,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'instax-mini-9',
    src: '/images/instax-mini-9-camera.jpeg',
    title: 'Instax Mini 9 Instant Camera',
    label: 'Retro Analog Optics',
    alt: 'Blue Fujifilm Instax Mini 9 instant camera ready for retro Polaroid photo moments at Mumbai and Pune celebrations',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'instax-keepsake-highlight',
    src: '/images/instax-keepsake-highlight.jpeg',
    title: 'Timeless Keepsake Print Highlight',
    label: 'VIP Memory Frame',
    alt: 'Minimalist warm-toned Polaroid instant print held in hand showcasing tactile keepsake quality for private milestones',
    aspectClass: 'aspect-[3/4]',
  },
];

export interface MagneticStripVideoItem {
  id: string;
  editionLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  videoSrc: string;
  alt: string;
}

export const MAGNETIC_STRIP_VIDEOS: MagneticStripVideoItem[] = [
  {
    id: 'acrylic-corporate-godaddy',
    editionLabel: 'Corporate Edition',
    badge: 'CORPORATE FAVORITE',
    title: 'GoDaddy Gather UP',
    subtitle:
      'Thick crystal-clear acrylic strip with crisp event branding and dual flush-mount magnets engineered for corporate summits and offsites.',
    videoSrc: '/videos/acrylic-strip-godaddy-gather-up.mp4',
    alt: 'Corporate Edition GoDaddy Gather UP branded acrylic magnetic photo strip reel by Palvit Photobooth',
  },
  {
    id: 'acrylic-wedding-shaam-shandaar',
    editionLabel: 'Wedding Edition',
    badge: 'WEDDING HIT',
    title: 'Shaam Shandaar',
    subtitle:
      'Custom red floral wedding acrylic magnetic strip featuring couple date typography, glossy edge finish, and instant guest takeaway appeal.',
    videoSrc: '/videos/acrylic-strip-shaam-shandaar.mp4',
    alt: 'Wedding Edition Shaam Shandaar red floral acrylic magnetic photo strip reel by Palvit Photobooth',
  },
];

/**
 * Animated Masonry Gallery renders all 27 unique media items:
 * 20 original celebration/AI Art photos + 1 Fridge Magnet video + 4 Instax photos + 2 Acrylic Magnetic Strip videos.
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'fm1',
    imageFile: 'fridge-magnet-booth-press.mp4',
    mediaType: 'video',
    videoSrc: '/videos/fridge-magnet-booth-press.mp4',
    alt: 'Fridge Magnet Booth press machine sealing instant custom photo magnet keepsake for wedding and corporate guests',
    category: 'Fridge Magnets',
    badge: 'NEW',
    caption: 'Instant Custom Fridge Magnet Prints · Live Press Demo',
    width: 540,
    height: 846,
  },
  {
    id: 'ix1',
    imageFile: 'instax-wedding-display-stand.jpeg',
    directSrc: '/images/instax-wedding-display-stand.jpeg',
    alt: 'Wedding Instax hanging display stand with couple portrait and live instant photo prints by Palvit Photobooth',
    category: 'Instax Camera',
    badge: 'WEDDING HIT',
    caption: 'Wedding Instax Hanging Display Stand · Couple Feature',
    width: 1200,
    height: 1600,
  },
  {
    id: 'ix2',
    imageFile: 'instax-event-print-collection.jpeg',
    directSrc: '/images/instax-event-print-collection.jpeg',
    alt: 'Event Instax and Polaroid instant print collection showcase captured at VIP celebration in Mumbai',
    category: 'Instax Camera',
    caption: 'Event Instax / Polaroid Print Collection Showcase',
    containFrame: true,
    width: 1514,
    height: 946,
  },
  {
    id: 'ix3',
    imageFile: 'instax-mini-9-camera.jpeg',
    directSrc: '/images/instax-mini-9-camera.jpeg',
    alt: 'Blue Instax Mini 9 instant camera close-up ready for retro wedding and party prints',
    category: 'Instax Camera',
    caption: 'Blue Instax Mini 9 Instant Camera Close-Up',
    width: 864,
    height: 1152,
  },
  {
    id: 'ix4',
    imageFile: 'instax-keepsake-highlight.jpeg',
    directSrc: '/images/instax-keepsake-highlight.jpeg',
    alt: 'Instax Polaroid keepsake highlight print showcasing tactile retro photo finish for private celebrations',
    category: 'Instax Camera',
    caption: 'Instax / Polaroid Keepsake Highlight Frame',
    width: 867,
    height: 1040,
  },
  {
    id: 'ms1',
    imageFile: 'acrylic-strip-godaddy-gather-up.mp4',
    mediaType: 'video',
    videoSrc: '/videos/acrylic-strip-godaddy-gather-up.mp4',
    alt: 'Corporate Edition GoDaddy Gather UP branded acrylic magnetic photo strip by Palvit Photobooth',
    category: 'Magnetic Strips',
    badge: 'CORPORATE FAVORITE',
    caption: 'Corporate Edition · GoDaddy Gather UP Acrylic Magnetic Strip',
    width: 478,
    height: 850,
  },
  {
    id: 'ms2',
    imageFile: 'acrylic-strip-shaam-shandaar.mp4',
    mediaType: 'video',
    videoSrc: '/videos/acrylic-strip-shaam-shandaar.mp4',
    alt: 'Wedding Edition Shaam Shandaar red floral acrylic magnetic photo strip by Palvit Photobooth',
    category: 'Magnetic Strips',
    badge: 'WEDDING HIT',
    caption: 'Wedding Edition · Shaam Shandaar Acrylic Magnetic Strip',
    width: 576,
    height: 1024,
  },
  {
    id: 'ai1',
    imageFile: 'ai-art-tata-power-christmas-2024.jpeg',
    alt: 'AI art watercolor smoke photo booth branded print for Tata Power Christmas 2024 corporate event',
    category: 'AI Art & Branded Prints',
    caption: 'Tata Power · Christmas 2024 Corporate Print',
    isBrandedPrint: true,
    width: 1066,
    height: 1600,
  },
  {
    id: 'ai2',
    imageFile: 'ai-art-max-life-goa-2023.jpeg',
    alt: 'AI art digital painting photo booth print for Max Life Insurance Broca Goa Meet July 2023 corporate offsite',
    category: 'AI Art & Branded Prints',
    caption: 'Max Life Insurance · Broca Goa Meet 2023',
    isBrandedPrint: true,
    width: 853,
    height: 1280,
  },
  {
    id: 'ai3',
    imageFile: 'ai-art-mahanagar-gas-30-years.jpeg',
    alt: 'AI art watercolor smoke portrait branded print for Mahanagar Gas 30 Glorious Years corporate celebration',
    category: 'AI Art & Branded Prints',
    caption: 'Mahanagar Gas · 30 Glorious Years Print',
    isBrandedPrint: true,
    width: 853,
    height: 1280,
  },
  {
    id: 'ai4',
    imageFile: 'ai-art-zee-marathi-frames-300.jpeg',
    alt: 'AI art digital painting photo booth print for Zee Marathi and Frames Production 300 episodes celebration event',
    category: 'AI Art & Branded Prints',
    caption: 'Zee Marathi & Frames Production · 300 Episodes',
    isBrandedPrint: true,
    width: 853,
    height: 1280,
  },
  {
    id: 'ai5',
    imageFile: 'ai-art-souvenir-pharma.jpeg',
    alt: 'AI art watercolor portrait corporate branded print for Souvenir Pharma Dydronir and CER10-300 event',
    category: 'AI Art & Branded Prints',
    caption: 'Souvenir Pharma · Dydronir / CER10-300 Print',
    isBrandedPrint: true,
    width: 1066,
    height: 1600,
  },
  {
    id: 'ai6',
    imageFile: 'ai-art-family-day-2023.jpeg',
    alt: 'AI art watercolor smoke portrait photo booth print with custom carnival frame for Family Day 2023 corporate event',
    category: 'AI Art & Branded Prints',
    caption: 'Family Day 2023 · Custom Carnival Frame',
    isBrandedPrint: true,
    width: 1066,
    height: 1600,
  },
  {
    id: 'ai7',
    imageFile: 'ai-art-raghav-5th-birthday-2025.jpeg',
    alt: 'AI art watercolor portrait photo booth keepsake print for Raghav 5th birthday party celebration',
    category: 'AI Art & Branded Prints',
    caption: "Raghav's 5th Birthday · Custom Keepsake Print",
    isBrandedPrint: true,
    width: 1066,
    height: 1600,
  },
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
