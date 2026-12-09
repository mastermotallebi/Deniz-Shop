export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  experienceBadge: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'deniz_shop',
  persianName: 'دنیز شاپ',
  latinName: 'Deniz Shop',
  domainTitle: 'کفش، کتونی، کیف، کمربند و اکسسوری',
  slogan: 'بیش از دو دهه تجربه در استایل کفش و کیف زنانه و مردانه',
  experienceBadge: 'بیش از ۲۰ سال تجربه در پوشاک و استایل',
  description:
    'فروشگاه دنیز شاپ (Deniz Shop) با بیش از دو دهه سابقه در عرضه انواع کفش و کتونی زنانه و مردانه، کیف، کمربند و اکسسوری‌های مرتبط با پوشاک، مجموعه‌ای متنوع برای استایل‌های اسپرت، روزمره و کلاسیک ارائه می‌دهد.',
  previewNotice:
    'نسخه پیش‌نمایش دنیز شاپ؛ تصاویر برخی اقلام و همچنین قیمت‌ها و موجودی‌ها به‌صورت نمونه ثبت شده‌اند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/751915638_17938780857290482_5782147089127930437_n_7eaad273.jpg`,
  palette: {
    primary: '#18181b',
    primaryHover: '#27272a',
    primarySoft: 'rgba(24, 24, 27, 0.08)',
    secondary: '#15803d',
    background: '#f7f7f8',
    surface: '#ffffff',
    surfaceAlt: '#f1f1f3',
    text: '#111113',
    muted: '#63636a',
    border: '#e4e4e7',
    dark: '#141416',
    darkElevated: '#202024',
  },
  searchKeywords: [
    'کتونی زنانه',
    'کتونی مردانه',
    'کیف دستی زنانه',
    'کفش کلاسیک',
    'کمربند چرمی',
    'کیف دوشی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
