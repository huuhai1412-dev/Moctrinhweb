export type PageId = 'home' | 'about' | 'shop' | 'blog' | 'contact';

export type ProductCategory = 'all' | 'bed' | 'wardrobe' | 'nightstand';

export type WoodType = 'oak' | 'walnut' | 'ash';

export interface ProductSizeOption {
  label: string;
  dimensions: string;
  priceDelta: number;
}

export interface ProductItem {
  id: string;
  code: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  shortDesc: string;
  description: string;
  basePrice: number;
  leadTime: string;
  warranty: string;
  image: string;
  imageAlt: string;
  woods: { id: WoodType; name: string; swatch: string; priceMultiplier: number }[];
  sizes: ProductSizeOption[];
  features: string[];
}

export interface QuoteCartItem {
  productId: string;
  code: string;
  name: string;
  image: string;
  woodId: WoodType;
  woodName: string;
  sizeLabel: string;
  dimensions: string;
  unitPrice: number;
  quantity: number;
}

export interface BlogArticle {
  id: string;
  category: 'Chọn gỗ' | 'Bố trí căn hộ' | 'Bảo quản';
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
  imageAlt: string;
  content: string[];
  keyTakeaways: string[];
}

export interface ConsultationRecord {
  id: string;
  submittedAt: string;
  fullName: string;
  phone: string;
  apartmentInfo: string;
  interests: string[];
  visitType: 'home' | 'showroom';
  notes: string;
}
