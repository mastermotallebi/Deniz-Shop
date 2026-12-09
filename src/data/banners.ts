import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/hero_sneakers_editorial_1796809936949.jpg';
import womensSneakerImg from '../assets/images/product_womens_sneaker_1796809935514.jpg';
import mensSneakerImg from '../assets/images/product_mens_sneaker_1796809937451.jpg';
import womensHandbagImg from '../assets/images/product_womens_handbag_1796809937940.jpg';
import leatherOxfordImg from '../assets/images/product_leather_oxford_1796809937011.jpg';
import crossbodyBagImg from '../assets/images/product_crossbody_bag_1796809938189.jpg';
import leatherBeltSvg from '../assets/images/product_leather_belt.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleShowcaseItem {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-deniz-collection',
    eyebrow: 'بیش از دو دهه تجربه در استایل کفش و کیف',
    title: 'کفش، کتونی و کیف به سبک دنیز شاپ',
    subtitle:
      'کالکشن جدید استایل‌های اسپرت، روزمره و کلاسیک زنانه و مردانه برای تکمیل استایل شخصی شما',
    ctaLabel: 'مشاهده کیف Noir Classic',
    targetProductId: 'deniz-womens-handbag-noir',
    image: heroEditorialImg,
    gradientBg: 'from-[#09090b] via-[#141416] to-[#27272a]',
  },
  {
    id: 'slide-womens-sneaker',
    eyebrow: 'راحتی و ترندهای روز زنانه',
    title: 'کتونی‌های روزمره و کالج‌های سبک',
    subtitle:
      'طراحی ارگونومیک با رنگ‌های خنثی و ترکیب جیر و چرم، آماده ست‌شدن با استایل کژوال هر فصل',
    ctaLabel: 'بررسی کتونی Luna Walk',
    targetProductId: 'deniz-womens-sneaker-cream',
    image: womensSneakerImg,
    gradientBg: 'from-[#18181b] via-[#27272a] to-[#3f3f46]',
  },
  {
    id: 'slide-mens-classic-sport',
    eyebrow: 'کالکشن مردانه اسپرت و کلاسیک',
    title: 'از کتونی رانینگ تا آکسفورد رسمی',
    subtitle:
      'تنوع کامل کفش‌های مردانه در سایزبندی استاندارد همراه با کمربند و اکسسوری‌های هماهنگ',
    ctaLabel: 'مشاهده کفش‌های مردانه',
    targetCategory: 'mens-shoes',
    image: leatherOxfordImg,
    gradientBg: 'from-[#141416] via-[#261c17] to-[#18181b]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-womens-shoes',
    tag: 'استایل زنانه',
    title: 'کتونی و لوفر زنانه',
    subtitle: 'راحتی روزمره با فرم مدرن',
    categoryId: 'womens-shoes',
    image: womensSneakerImg,
    surfaceGradient: 'from-[#18181b] via-[#27272a] to-[#3f3f46]',
  },
  {
    id: 'quad-mens-shoes',
    tag: 'استایل مردانه',
    title: 'کتونی اسپرت و کفش رسمی',
    subtitle: 'از تمرین روزانه تا استایل مجلسی',
    categoryId: 'mens-shoes',
    image: mensSneakerImg,
    surfaceGradient: 'from-[#111113] via-[#1f1f23] to-[#323238]',
  },
  {
    id: 'quad-bags',
    tag: 'کیف و کوله',
    title: 'کیف دستی و دوشی',
    subtitle: 'مدل‌های ساختاریافته و مینیمال',
    categoryId: 'bags',
    image: crossbodyBagImg,
    surfaceGradient: 'from-[#1c1917] via-[#292524] to-[#44403c]',
  },
  {
    id: 'quad-belts',
    tag: 'تکمیل‌کننده استایل',
    title: 'کمربند و اکسسوری',
    subtitle: 'ست‌های چرمی و کیف پول',
    categoryId: 'belts-accessories',
    image: leatherBeltSvg,
    surfaceGradient: 'from-[#09090b] via-[#18181b] to-[#27272a]',
  },
];

export const PARTNER_BRANDS_ROW_1: StyleShowcaseItem[] = [
  { id: 'st-sport', name: 'Sport & Running', subtitle: 'کتونی‌های سبک پیاده‌روی و ورزش' },
  { id: 'st-street', name: 'Urban Street', subtitle: 'استایل‌های کژوال جوان‌پسند' },
  { id: 'st-oxford', name: 'Classic Formal', subtitle: 'کفش‌های رسمی آکسفورد و مجلسی' },
  { id: 'st-tote', name: 'Structured Tote', subtitle: 'کیف‌های دستی ایستاده و اداری' },
  { id: 'st-loafer', name: 'Everyday Loafer', subtitle: 'کالج‌های راحت و بدون بند' },
  { id: 'st-mono', name: 'Monochrome Edit', subtitle: 'کالکشن مشکی و خنثی دنیز شاپ' },
];

export const PARTNER_BRANDS_ROW_2: StyleShowcaseItem[] = [
  { id: 'st-crossbody', name: 'Crossbody Bag', subtitle: 'کیف‌های دوشی جمع‌وجور روزمره' },
  { id: 'st-chelsea', name: 'Chelsea & Boot', subtitle: 'نیم‌بوت‌های پاییزی و زمستانی' },
  { id: 'st-belt', name: 'Reversible Belt', subtitle: 'کمربندهای دو رو مشکی و قهوه‌ای' },
  { id: 'st-backpack', name: 'Metro Backpack', subtitle: 'کوله‌پشتی‌های سبک دانشجویی و شهری' },
  { id: 'st-wallet', name: 'Leather Wallet', subtitle: 'کیف پول و جاکارتی مینیمال' },
  { id: 'st-legacy', name: '20+ Years Craft', subtitle: 'تجربه دو دهه انتخاب دقیق' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-womens-collection',
    title: 'کفش، کتونی و کیف زنانه دنیز',
    subtitle: 'ترکیب مدل‌های روزمره و مجلسی مطابق ترندهای روز',
    categoryId: 'womens-shoes',
    image: womensHandbagImg,
  },
  {
    id: 'spot-mens-collection',
    title: 'کفش کلاسیک و اسپرت مردانه',
    subtitle: 'از کتونی‌های تنفس‌پذیر تا آکسفورد و نیم‌بوت چلسی',
    categoryId: 'mens-shoes',
    image: leatherOxfordImg,
  },
];
