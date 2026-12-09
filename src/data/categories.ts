export type CategoryId =
  | 'all'
  | 'womens-shoes'
  | 'mens-shoes'
  | 'bags'
  | 'belts-accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام کفش‌ها، کتونی‌ها، کیف‌ها، کمربندها و اکسسوری‌های دنیز شاپ',
  },
  {
    id: 'womens-shoes',
    title: 'کفش و کتونی زنانه',
    shortTitle: 'کفش زنانه',
    description: 'کتونی‌های روزمره، کالج و لوفر زنانه متناسب با استایل اسپرت و کژوال',
  },
  {
    id: 'mens-shoes',
    title: 'کفش و کتونی مردانه',
    shortTitle: 'کفش مردانه',
    description: 'کتونی‌های رانینگ و شهری، کفش‌های کلاسیک آکسفورد و نیم‌بوت مردانه',
  },
  {
    id: 'bags',
    title: 'کیف و کوله‌پشتی',
    shortTitle: 'کیف و کوله',
    description: 'کیف دستی ساختاریافته، کیف دوشی روزمره و کوله‌پشتی‌های سبک شهری',
  },
  {
    id: 'belts-accessories',
    title: 'کمربند و اکسسوری',
    shortTitle: 'کمربند و اکسسوری',
    description: 'کمربندهای چرمی دو رو، کیف پول، جاکارتی و اکسسوری‌های تکمیل استایل',
  },
];
