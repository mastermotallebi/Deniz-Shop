import type { CategoryId } from './categories';

import womensSneakerImg from '../assets/images/product_womens_sneaker_1796809935514.jpg';
import mensSneakerImg from '../assets/images/product_mens_sneaker_1796809937451.jpg';
import womensHandbagImg from '../assets/images/product_womens_handbag_1796809937940.jpg';
import leatherOxfordImg from '../assets/images/product_leather_oxford_1796809937011.jpg';
import crossbodyBagImg from '../assets/images/product_crossbody_bag_1796809938189.jpg';
import leatherBeltSvg from '../assets/images/product_leather_belt.svg';
import urbanBackpackSvg from '../assets/images/product_urban_backpack.svg';
import womensLoaferSvg from '../assets/images/product_womens_loafer.svg';
import chelseaBootSvg from '../assets/images/product_chelsea_boot.svg';
import leatherWalletSvg from '../assets/images/product_leather_wallet.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'deniz-womens-sneaker-cream',
    title: 'کتونی روزمره زنانه دنیز مدل Luna Walk رویه جیر و چرم',
    englishModel: 'Deniz Luna Walk',
    brandName: 'Deniz Shop',
    categoryId: 'womens-shoes',
    categoryLabel: 'کفش و کتونی زنانه',
    image: womensSneakerImg,
    gallery: [womensSneakerImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'کتونی زنانه سبک با ترکیب رنگ کرم و خاکی، کفی طبی نرم و زیره عسلی ضدلغزش برای استفاده روزانه.',
    fullDescription:
      'کتونی Luna Walk از کالکشن روزمره دنیز شاپ با طراحی ظریف و رنگ‌بندی خنثی، به‌راحتی با مانتو، شلوار جین و استایل‌های کژوال ست می‌شود. رویه ترکیبی چرم صنعتی باکیفیت و قطعات شبه‌جیر در کنار کفی تنفس‌پذیر، راحتی طولانی‌مدت در پیاده‌روی‌های شهری را فراهم می‌کند. (اطلاعات و موجودی این محصول به‌عنوان نمونه در پیش‌نمایش ثبت شده است.)',
    variants: [
      {
        id: 'luna-cream-37',
        label: 'کرم و بژ · سایز ۳۷',
        colorName: 'کرم و بژ',
        colorHex: '#d6c8b8',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۳۷ (قالب استاندارد)',
        price: 2450000,
        originalPrice: 2890000,
        stock: 8,
        image: womensSneakerImg,
      },
      {
        id: 'luna-cream-38',
        label: 'کرم و بژ · سایز ۳۸',
        colorName: 'کرم و بژ',
        colorHex: '#d6c8b8',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۳۸ (قالب استاندارد)',
        price: 2450000,
        originalPrice: 2890000,
        stock: 11,
        image: womensSneakerImg,
      },
      {
        id: 'luna-stone-39',
        label: 'طوسی روشن · سایز ۳۹',
        colorName: 'طوسی روشن',
        colorHex: '#a1a1aa',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۳۹ (قالب استاندارد)',
        price: 2490000,
        stock: 5,
        image: womensSneakerImg,
      },
      {
        id: 'luna-cream-40',
        label: 'کرم و بژ · سایز ۴۰',
        colorName: 'کرم و بژ',
        colorHex: '#d6c8b8',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۴۰ (قالب استاندارد)',
        price: 2450000,
        stock: 0,
        image: womensSneakerImg,
      },
    ],
    specs: [
      { label: 'رده کاربری', value: 'روزمره، پیاده‌روی و استایل کژوال زنانه' },
      { label: 'جنس رویه', value: 'ترکیب رویه بافت‌دار و قطعات جیر لطیف (نمونه)' },
      { label: 'زیره', value: 'لاستیک مقاوم با شیارهای ضدلغزش عسلی' },
      { label: 'نحوه بسته شدن', value: 'بندی با زبانه نرم و پد پاشنه' },
      { label: 'محدوده سایزبندی', value: '۳۷ تا ۴۰ (راهنمای نمونه)' },
    ],
    faqs: [
      {
        question: 'قالب این کتونی زنانه استاندارد است یا باید یک سایز بزرگ‌تر انتخاب کرد؟',
        answer:
          'در این مدل نمونه، قالب استاندارد در نظر گرفته شده است و برای پاهای با پنجه پهن، انتخاب سایز معمول یا بررسی سانتی‌متر کفی توصیه می‌شود.',
      },
      {
        question: 'روش تمیز کردن بخش‌های جیر رویه چگونه است؟',
        answer:
          'برای حفظ بافت جیر، استفاده از برس نرم خشک یا اسپری تمیزکننده مخصوص جیر بدون شست‌وشوی مستقیم با آب پیشنهاد می‌شود.',
      },
    ],
  },
  {
    id: 'deniz-mens-sneaker-carbon',
    title: 'کتونی اسپرت مردانه دنیز مدل Carbon Stride مشکی ذغالی',
    englishModel: 'Deniz Carbon Stride',
    brandName: 'Deniz Shop',
    categoryId: 'mens-shoes',
    categoryLabel: 'کفش و کتونی مردانه',
    image: mensSneakerImg,
    gallery: [mensSneakerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کتونی مردانه مشکی و ذغالی با رویه مش تنفس‌پذیر و زیره میانی ضربه‌گیر مناسب باشگاه و استفاده روزمره.',
    fullDescription:
      'مدل Carbon Stride برای آقایان و جوانان علاقه‌مند به استایل اسپرت و پوشیدن طولانی‌مدت در طول روز طراحی شده است. ترکیب رنگ مشکی مات و خاکستری ذغالی، این کتونی را به گزینه‌ای هماهنگ با شلوارهای اسلش، جاگر و جین تیره تبدیل می‌کند. (اطلاعات و موجودی این محصول نمونه است.)',
    variants: [
      {
        id: 'carbon-black-41',
        label: 'مشکی ذغالی · سایز ۴۱',
        colorName: 'مشکی ذغالی',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۴۱',
        price: 2780000,
        originalPrice: 3150000,
        stock: 9,
        image: mensSneakerImg,
      },
      {
        id: 'carbon-black-42',
        label: 'مشکی ذغالی · سایز ۴۲',
        colorName: 'مشکی ذغالی',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۴۲',
        price: 2780000,
        originalPrice: 3150000,
        stock: 14,
        image: mensSneakerImg,
      },
      {
        id: 'carbon-slate-43',
        label: 'نوک‌مدادی · سایز ۴۳',
        colorName: 'نوک‌مدادی',
        colorHex: '#3f3f46',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۴۳',
        price: 2820000,
        stock: 6,
        image: mensSneakerImg,
      },
    ],
    specs: [
      { label: 'رده کاربری', value: 'اسپرت، پیاده‌روی تند و باشگاه' },
      { label: 'جنس رویه', value: 'مش مهندسی تنفس‌پذیر با تقویت‌کننده‌های مات' },
      { label: 'زیره میانی', value: 'فوم فشرده سبک با جذب ضربه در پاشنه' },
      { label: 'استایل', value: 'اسپرت مونوکروم مردانه و نوجوان' },
    ],
    faqs: [
      {
        question: 'آیا این کتونی برای پیاده‌روی طولانی و استفاده روزمره مناسب است؟',
        answer:
          'بله، ساختار رویه مشبک جریان هوا را حفظ می‌کند و زیره میانی ضربه‌گیر فشار به کف پا را در پیاده‌روی کاهش می‌دهد.',
      },
    ],
  },
  {
    id: 'deniz-womens-handbag-noir',
    title: 'کیف دستی ساختاریافته زنانه دنیز مدل Noir Classic قفل فلزی',
    englishModel: 'Deniz Noir Tote',
    brandName: 'Deniz Shop',
    categoryId: 'bags',
    categoryLabel: 'کیف و کوله‌پشتی',
    image: womensHandbagImg,
    gallery: [womensHandbagImg, crossbodyBagImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'انتخاب استایل',
    bestSellerRank: 3,
    shortDescription:
      'کیف دستی زنانه مشکی با فرم ایستاده، دسته بالایی محکم، بند دوشی قابل تنظیم و قفل فلزی نقره‌ای.',
    fullDescription:
      'کیف Noir Classic یکی از شاخص‌ترین مدل‌های کلکسیون کیف دنیز شاپ است که هم برای استایل رسمی و اداری و هم برای قرارهای روزمره کاربرد دارد. بدنه خوش‌فرم، جیب داخلی زیپ‌دار و قفل فلزی برس‌خورده جلوه‌ای شیک و ماندگار ایجاد می‌کنند. (اطلاعات نمونه جهت پیش‌نمایش)',
    variants: [
      {
        id: 'noir-bag-black-std',
        label: 'مشکی مات · سایز متوسط',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'ابعاد و نسخه',
        optionValue: 'متوسط (۲۸×۲۱ سانتی‌متر)',
        price: 2150000,
        originalPrice: 2490000,
        stock: 10,
        image: womensHandbagImg,
      },
      {
        id: 'noir-bag-charcoal-lg',
        label: 'ذغالی تیره · سایز بزرگ',
        colorName: 'ذغالی تیره',
        colorHex: '#27272a',
        optionGroupLabel: 'ابعاد و نسخه',
        optionValue: 'بزرگ (۳۳×۲۴ سانتی‌متر)',
        price: 2390000,
        stock: 4,
        image: womensHandbagImg,
      },
    ],
    specs: [
      { label: 'نوع حمل', value: 'دستی + بند بلند دوشی جداشدنی' },
      { label: 'جنس رویه', value: 'چرم دانه ریز مقاوم با آستر پارچه‌ای' },
      { label: 'نوع بسته شدن', value: 'درب تاشو با قفل پیچی فلزی برس‌خورده' },
      { label: 'فضای داخلی', value: 'دو بخش اصلی + جیب زیپ‌دار داخلی' },
    ],
    faqs: [
      {
        question: 'آیا بند دوشی بلند همراه کیف ارائه می‌شود؟',
        answer:
          'بله، در مشخصات نمونه این مدل یک بند قابل تنظیم هماهنگ با بدنه کیف برای استفاده دوشی در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'deniz-mens-oxford-espresso',
    title: 'کفش رسمی مردانه دنیز مدل Oxford Heritage قهوه‌ای سوخته',
    englishModel: 'Deniz Oxford Heritage',
    brandName: 'Deniz Shop',
    categoryId: 'mens-shoes',
    categoryLabel: 'کفش و کتونی مردانه',
    image: leatherOxfordImg,
    gallery: [leatherOxfordImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کفش کلاسیک مردانه بنددار با دوخت دور ظریف، پنجه کپ‌تو و پاشنه لایه‌دار برای استایل رسمی.',
    fullDescription:
      'کفش Oxford Heritage انتخابی اصیل برای مجالس، جلسات کاری و ست‌کردن با کت‌وشلوار سرمه‌ای، طوسی یا مشکی است. پرداخت صیقلی رویه و دور دوزی کلاسیک، امضای تجربه بیش از دو دهه دنیز شاپ در کفش‌های رسمی مردانه است. (مشخصات نمونه)',
    variants: [
      {
        id: 'ox-espresso-41',
        label: 'قهوه‌ای اسپرسو · سایز ۴۱',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#432818',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۴۱',
        price: 3650000,
        originalPrice: 4100000,
        stock: 6,
        image: leatherOxfordImg,
      },
      {
        id: 'ox-espresso-42',
        label: 'قهوه‌ای اسپرسو · سایز ۴۲',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#432818',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۴۲',
        price: 3650000,
        originalPrice: 4100000,
        stock: 7,
        image: leatherOxfordImg,
      },
      {
        id: 'ox-black-43',
        label: 'مشکی کلاسیک · سایز ۴۳',
        colorName: 'مشکی کلاسیک',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۴۳',
        price: 3650000,
        stock: 5,
        image: leatherOxfordImg,
      },
    ],
    specs: [
      { label: 'سبک طراحی', value: 'آکسفورد کپ‌تو کلاسیک' },
      { label: 'جنس رویه و آستر', value: 'رویه پرداخت صیقلی و آستر داخلی تنفس‌پذیر (نمونه)' },
      { label: 'دوخت زیره', value: 'حاشیه‌دوزی کلاسیک با پاشنه استاندارد' },
      { label: 'پیشنهاد ست استایل', value: 'کت‌وشلوار رسمی یا استایل اسمارت کژوال همراه کمربند هم‌رنگ' },
    ],
    faqs: [
      {
        question: 'بهترین روش نگهداری از کفش‌های کلاسیک پرداخت‌شده چیست؟',
        answer:
          'استفاده از قالب کفش پس از پوشیدن و واکس نرم هم‌رنگ یا بی‌رنگ باعث حفظ فرم پنجه و درخشش رویه می‌شود.',
      },
    ],
  },
  {
    id: 'deniz-crossbody-camel',
    title: 'کیف دوشی روزمره دنیز مدل Pebble Crossbody شتری و خاکی',
    englishModel: 'Deniz Pebble Crossbody',
    brandName: 'Deniz Shop',
    categoryId: 'bags',
    categoryLabel: 'کیف و کوله‌پشتی',
    image: crossbodyBagImg,
    gallery: [crossbodyBagImg, womensHandbagImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کیف دوشی سبک با بافت پبل، زیپ فلزی روان و بند قابل تنظیم برای استفاده روزمره بانوان و آقایان.',
    fullDescription:
      'کیف دوشی Pebble Crossbody با طراحی جمع‌وجور و یونیسکس، فضای کافی برای گوشی، کیف پول، کلید و اقلام ضروری روزمره را در اختیارتان می‌گذارد. رنگ خاکی-شتری این مدل به‌راحتی با استایل‌های روشن و تیره هماهنگ می‌شود. (داده نمونه)',
    variants: [
      {
        id: 'cross-camel',
        label: 'شتری خاکی · سایز استاندارد',
        colorName: 'شتری خاکی',
        colorHex: '#a38b71',
        optionGroupLabel: 'نوع بند و ابعاد',
        optionValue: '۲۲×۱۸×۷ سانتی‌متر · بند قابل تنظیم',
        price: 1580000,
        originalPrice: 1850000,
        stock: 15,
        image: crossbodyBagImg,
      },
      {
        id: 'cross-black',
        label: 'مشکی پبل · سایز استاندارد',
        colorName: 'مشکی پبل',
        colorHex: '#18181b',
        optionGroupLabel: 'نوع بند و ابعاد',
        optionValue: '۲۲×۱۸×۷ سانتی‌متر · بند قابل تنظیم',
        price: 1580000,
        stock: 9,
        image: crossbodyBagImg,
      },
    ],
    specs: [
      { label: 'سبک استفاده', value: 'دوشی و کراس‌بادی روزمره (مناسب بانوان و آقایان)' },
      { label: 'بافت رویه', value: 'بافت دانه پبل مقاوم در برابر خط‌وخش روزانه' },
      { label: 'بسته شدن', value: 'زیپ فلزی با سرزیپ هماهنگ' },
      { label: 'طول بند', value: 'قابل تنظیم برای قدهای مختلف' },
    ],
    faqs: [
      {
        question: 'آیا گوشی‌های صفحه‌بزرگ و کیف پول معمولی داخل این کیف جا می‌شوند؟',
        answer:
          'بله، ارتفاع ۲۲ سانتی‌متری این مدل نمونه فضای کافی برای گوشی، کیف پول و جاکلیدی دارد.',
      },
    ],
  },
  {
    id: 'deniz-leather-belt-duo',
    title: 'کمربند چرمی دو رو دنیز مدل Reversible Classic سگک استیل',
    englishModel: 'Deniz Reversible Belt',
    brandName: 'Deniz Shop',
    categoryId: 'belts-accessories',
    categoryLabel: 'کمربند و اکسسوری',
    image: leatherBeltSvg,
    gallery: [leatherBeltSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کمربند دو رو با سگک چرخشی فلزی (یک سمت مشکی، سمت دیگر قهوه‌ای) مناسب استایل رسمی و روزمره.',
    fullDescription:
      'اگر به دنبال یک کمربند همه‌کاره هستید، مدل دو رو Reversible Classic با چرخش ساده سگک امکان استفاده در دو رنگ مشکی و قهوه‌ای تیره را می‌دهد و با هر دو کفش رسمی و روزمره ست می‌شود. (تصویر و مشخصات نمونه)',
    variants: [
      {
        id: 'belt-110',
        label: 'مشکی / قهوه‌ای · سایز ۱۱۰ سانتی‌متر',
        colorName: 'مشکی / قهوه‌ای',
        colorHex: '#27272a',
        optionGroupLabel: 'طول کمربند',
        optionValue: '۱۱۰ سانتی‌متر (پهنای ۳.۵ سانتی‌متر)',
        price: 890000,
        originalPrice: 1050000,
        stock: 20,
        image: leatherBeltSvg,
      },
      {
        id: 'belt-120',
        label: 'مشکی / قهوه‌ای · سایز ۱۲۰ سانتی‌متر',
        colorName: 'مشکی / قهوه‌ای',
        colorHex: '#432818',
        optionGroupLabel: 'طول کمربند',
        optionValue: '۱۲۰ سانتی‌متر (پهنای ۳.۵ سانتی‌متر)',
        price: 890000,
        stock: 14,
        image: leatherBeltSvg,
      },
    ],
    specs: [
      { label: 'ویژگی کلیدی', value: 'دو رو با مکانیزم چرخشی سگک (مشکی و قهوه‌ای)' },
      { label: 'پهنای تسمه', value: '۳.۵ سانتی‌متر مناسب شلوار پارچه‌ای و کتان' },
      { label: 'جنس سگک', value: 'آلیاژ فلزی برس‌خورده مات' },
    ],
    faqs: [
      {
        question: 'آیا امکان کوتاه کردن سایز کمربند وجود دارد؟',
        answer:
          'بله، در کمربندهای سگک‌پیچی استاندارد، بند از بخش متصل به سگک به‌سادگی متناسب با سایز کمر کوتاه می‌شود.',
      },
    ],
  },
  {
    id: 'deniz-womens-loafer-ivory',
    title: 'کالج و لوفر روزمره زنانه دنیز مدل Ivory Bit کرم استخوانی',
    englishModel: 'Deniz Ivory Bit Loafer',
    brandName: 'Deniz Shop',
    categoryId: 'womens-shoes',
    categoryLabel: 'کفش و کتونی زنانه',
    image: womensLoaferSvg,
    gallery: [womensLoaferSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'کالج زنانه بدون بند با سگک تزئینی فلزی و پاشنه تخت سبک مناسب محیط کار، دانشگاه و استایل اسمارت کژوال.',
    fullDescription:
      'لوفر Ivory Bit با خطوط تمیز و طراحی بدون بند، پوشیدن سریع و استایل شیک روزمره را در اختیار بانوان قرار می‌دهد. رنگ استخوانی ملایم آن همراه با شلوارهای پارچه‌ای و کتان ترکیبی چشم‌نواز می‌سازد. (مدل نمونه)',
    variants: [
      {
        id: 'loafer-ivory-37',
        label: 'استخوانی · سایز ۳۷',
        colorName: 'استخوانی',
        colorHex: '#e7e0d6',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۳۷',
        price: 1980000,
        stock: 9,
        image: womensLoaferSvg,
      },
      {
        id: 'loafer-ivory-38',
        label: 'استخوانی · سایز ۳۸',
        colorName: 'استخوانی',
        colorHex: '#e7e0d6',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۳۸',
        price: 1980000,
        stock: 12,
        image: womensLoaferSvg,
      },
      {
        id: 'loafer-black-39',
        label: 'مشکی مات · سایز ۳۹',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۳۹',
        price: 1980000,
        stock: 7,
        image: womensLoaferSvg,
      },
    ],
    specs: [
      { label: 'مدل', value: 'لوفر کلاسیک زنانه با یراق فلزی ظریف' },
      { label: 'ارتفاع پاشنه', value: '۲ سانتی‌متر استاندارد راحت' },
      { label: 'مناسب برای', value: 'اداری، دانشگاه، استفاده روزمره و نیمه‌رسمی' },
    ],
    faqs: [
      {
        question: 'آیا پشت پاشنه کفش در استفاده‌های اولیه زخم ایجاد می‌کند؟',
        answer:
          'در طراحی این مدل نمونه از آستر نرم داخلی و لبه لطیف پاشنه برای راحتی بیشتر در اولین پوشیدن استفاده شده است.',
      },
    ],
  },
  {
    id: 'deniz-urban-backpack-slate',
    title: 'کوله‌پشتی شهری مینیمال دنیز مدل Metro Pack مشکی ذغالی',
    englishModel: 'Deniz Metro Pack',
    brandName: 'Deniz Shop',
    categoryId: 'bags',
    categoryLabel: 'کیف و کوله‌پشتی',
    image: urbanBackpackSvg,
    gallery: [urbanBackpackSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'کوله‌پشتی روزمره و دانشجویی با رویه مقاوم در برابر پاشش آب، محفظه لپ‌تاپ و بندهای ارگونومیک.',
    fullDescription:
      'Metro Pack یک کوله‌پشتی مینیمال و شیک برای دانشجویان، جوانان و رفت‌وآمدهای روزانه است. ظاهر مونوکروم و بدون شلوغی آن با کتونی‌های اسپرت و استایل‌های شهری کاملاً هماهنگ است. (مدل نمونه)',
    variants: [
      {
        id: 'metro-pack-black',
        label: 'مشکی ذغالی · ۱۸ لیتر',
        colorName: 'مشکی ذغالی',
        colorHex: '#27272a',
        optionGroupLabel: 'ظرفیت و ابعاد',
        optionValue: '۱۸ لیتر · مناسب لپ‌تاپ ۱۵ اینچ',
        price: 2280000,
        originalPrice: 2590000,
        stock: 11,
        image: urbanBackpackSvg,
      },
    ],
    specs: [
      { label: 'ظرفیت اسمی', value: '۱۸ لیتر با جیب جلویی زیپ‌دار' },
      { label: 'محفظه داخلی', value: 'دارای بخش پددار لپ‌تاپ و تبلت' },
      { label: 'کاربری', value: 'روزمره، دانشگاه و سفر کوتاه (بانوان و آقایان)' },
    ],
    faqs: [
      {
        question: 'وزن خالی کوله چقدر است؟',
        answer: 'در طراحی نمونه این مدل، متریال سبک در نظر گرفته شده تا وزن روی شانه‌ها به حداقل برسد.',
      },
    ],
  },
  {
    id: 'deniz-chelsea-boot-noir',
    title: 'نیم‌بوت چلسی مردانه دنیز مدل Chelsea Lug مشکی کلاسیک',
    englishModel: 'Deniz Chelsea Lug',
    brandName: 'Deniz Shop',
    categoryId: 'mens-shoes',
    categoryLabel: 'کفش و کتونی مردانه',
    image: chelseaBootSvg,
    gallery: [chelseaBootSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'نیم‌بوت چرمی کلاسیک با کش کناری انعطاف‌پذیر، بندک پشت پاشنه و زیره آج‌دار مقاوم برای پاییز و زمستان.',
    fullDescription:
      'نیم‌بوت Chelsea Lug بدون نیاز به بند با کش‌های کناری محکم به‌سرعت پوشیده می‌شود و برای استایل‌های پاییزی با پالتو یا ژاکت بافت یک انتخاب بی‌نقص است. (مدل نمونه)',
    variants: [
      {
        id: 'chelsea-41',
        label: 'مشکی مات · سایز ۴۱',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۴۱',
        price: 3890000,
        stock: 5,
        image: chelseaBootSvg,
      },
      {
        id: 'chelsea-42',
        label: 'مشکی مات · سایز ۴۲',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۴۲',
        price: 3890000,
        stock: 7,
        image: chelseaBootSvg,
      },
      {
        id: 'chelsea-43',
        label: 'مشکی مات · سایز ۴۳',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'سایز ۴۳',
        price: 3890000,
        stock: 4,
        image: chelseaBootSvg,
      },
    ],
    specs: [
      { label: 'فرم ساق', value: 'نیم‌بوت چلسی با کش کناری دوتایی' },
      { label: 'زیره', value: 'آج‌دار مقاوم در برابر سطوح مرطوب' },
      { label: 'فصل مناسب', value: 'پاییز، زمستان و استایل اسمارت کژوال' },
    ],
    faqs: [],
  },
  {
    id: 'deniz-wallet-minimal',
    title: 'ست کیف پول و جاکارتی چرمی مینیمال دنیز مدل Slim Fold',
    englishModel: 'Deniz Slim Fold Wallet',
    brandName: 'Deniz Shop',
    categoryId: 'belts-accessories',
    categoryLabel: 'کمربند و اکسسوری',
    image: leatherWalletSvg,
    gallery: [leatherWalletSvg, leatherBeltSvg],
    hasVariants: false,
    shortDescription:
      'کیف پول جیبی دو لت باریک به همراه جاکارتی هماهنگ، دوخت ظریف و پلاک مینیمال فلزی.',
    fullDescription:
      'اکسسوری Slim Fold برای افرادی طراحی شده که نظم کارت‌های بانکی و اسکناس را در ضخامت کم می‌پسندند و می‌خواهند کنار کیف یا کمربند خود ست چرمی هماهنگی داشته باشند. (نمونه)',
    variants: [
      {
        id: 'wallet-slim-black',
        label: 'مشکی دانه ریز · ست دو تکه',
        colorName: 'مشکی دانه ریز',
        colorHex: '#18181b',
        optionGroupLabel: 'تعداد اسلات کارت',
        optionValue: '۶ جای کارت + محفظه اسکناس + جاکارتی',
        price: 740000,
        originalPrice: 880000,
        stock: 18,
        image: leatherWalletSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'کیف پول جیبی دو لت + جاکارتی مجزا' },
      { label: 'ابعاد بسته', value: '۱۱ × ۹ سانتی‌متر (ضخامت باریک)' },
      { label: 'پیشنهاد هدیه', value: 'مناسب ست‌کردن با کمربند مشکی دنیز شاپ' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
