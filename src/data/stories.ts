import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'womens-sneaker'
  | 'mens-sneaker'
  | 'handbag'
  | 'oxford'
  | 'crossbody'
  | 'belt'
  | 'boot'
  | 'wallet';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-womens-sneaker',
    title: 'کتونی زنانه',
    icon: 'womens-sneaker',
    badge: 'جدید',
    slides: [
      {
        id: 'st-w-1',
        headline: 'کتونی روزمره زنانه Luna Walk',
        caption: 'ترکیب رویه کرم و جیر بژ با زیره ضدلغزش عسلی برای پیاده‌روی و استایل کژوال.',
        accentLabel: 'استایل زنانه',
        targetProductId: 'deniz-womens-sneaker-cream',
        gradientClass: 'from-zinc-900 via-neutral-800 to-stone-900',
      },
      {
        id: 'st-w-2',
        headline: 'انتخاب رنگ و سایز استاندارد',
        caption: 'امکان بررسی موجودی هر سایز (۳۷ تا ۴۰) پیش از افزودن به سبد خرید در صفحه محصول.',
        accentLabel: 'انتخاب سایز',
        targetProductId: 'deniz-womens-sneaker-cream',
        gradientClass: 'from-stone-900 via-zinc-900 to-neutral-950',
      },
    ],
  },
  {
    id: 'story-mens-sneaker',
    title: 'کتونی مردانه',
    icon: 'mens-sneaker',
    badge: 'پرفروش',
    slides: [
      {
        id: 'st-m-1',
        headline: 'کتونی اسپرت مردانه Carbon Stride',
        caption: 'رویه مشبک تنفس‌پذیر و زیره ضربه‌گیر برای ورزش، باشگاه و استفاده طولانی روزانه.',
        accentLabel: 'اسپرت مردانه',
        targetProductId: 'deniz-mens-sneaker-carbon',
        gradientClass: 'from-zinc-950 via-zinc-800 to-neutral-900',
      },
    ],
  },
  {
    id: 'story-handbag',
    title: 'کیف دستی',
    icon: 'handbag',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-h-1',
        headline: 'کیف ساختاریافته Noir Classic',
        caption: 'طراحی ایستاده، قفل فلزی نقره‌ای و بند دوشی جداشدنی مناسب استایل رسمی و روزمره.',
        accentLabel: 'کالکشن کیف',
        targetProductId: 'deniz-womens-handbag-noir',
        gradientClass: 'from-neutral-950 via-zinc-900 to-black',
      },
    ],
  },
  {
    id: 'story-oxford',
    title: 'کفش رسمی',
    icon: 'oxford',
    slides: [
      {
        id: 'st-o-1',
        headline: 'کفش کلاسیک Oxford Heritage',
        caption: 'چرم پرداخت‌شده قهوه‌ای اسپرسو و مشکی برای مجالس، محیط کاری و ست‌های رسمی.',
        accentLabel: 'استایل کلاسیک',
        targetProductId: 'deniz-mens-oxford-espresso',
        gradientClass: 'from-stone-950 via-neutral-900 to-zinc-950',
      },
    ],
  },
  {
    id: 'story-crossbody',
    title: 'کیف دوشی',
    icon: 'crossbody',
    slides: [
      {
        id: 'st-c-1',
        headline: 'کیف دوشی مینیمال Pebble',
        caption: 'سبک، جادار و مناسب حمل گوشی و وسایل روزمره بانوان و آقایان در دو رنگ شتری و مشکی.',
        accentLabel: 'روزمره و سبک',
        targetProductId: 'deniz-crossbody-camel',
        gradientClass: 'from-stone-900 via-zinc-800 to-neutral-900',
      },
    ],
  },
  {
    id: 'story-belt',
    title: 'کمربند چرمی',
    icon: 'belt',
    slides: [
      {
        id: 'st-b-1',
        headline: 'کمربند دو رو مشکی و قهوه‌ای',
        caption: 'یک کمربند برای دو استایل مختلف با سگک استیل چرخشی و پهنای استاندارد ۳.۵ سانتی‌متر.',
        accentLabel: 'اکسسوری کاربردی',
        targetProductId: 'deniz-leather-belt-duo',
        gradientClass: 'from-zinc-900 via-stone-800 to-zinc-950',
      },
    ],
  },
  {
    id: 'story-boot',
    title: 'نیم‌بوت و کالج',
    icon: 'boot',
    slides: [
      {
        id: 'st-bt-1',
        headline: 'نیم‌بوت چلسی و لوفرهای روزمره',
        caption: 'مدل‌های بدون بند برای پوشیدن سریع در استایل‌های پاییزی و اسمارت کژوال.',
        accentLabel: 'اسمارت کژوال',
        targetProductId: 'deniz-chelsea-boot-noir',
        gradientClass: 'from-neutral-900 via-zinc-900 to-stone-950',
      },
    ],
  },
  {
    id: 'story-wallet',
    title: 'کیف پول و ست',
    icon: 'wallet',
    slides: [
      {
        id: 'st-wl-1',
        headline: 'ست کیف پول و جاکارتی Slim Fold',
        caption: 'گزینه شیک و کاربردی برای نظم‌دهی کارت‌ها و تکمیل اکسسوری‌های چرمی.',
        accentLabel: 'اکسسوری استایل',
        targetProductId: 'deniz-wallet-minimal',
        gradientClass: 'from-zinc-950 via-neutral-800 to-zinc-900',
      },
    ],
  },
];
