export type MenuCategory = 'all' | 'coffee' | 'tea' | 'bakery' | 'snacks';

export type ItemCategory = Exclude<MenuCategory, 'all'>;

export interface CustomizationChoice {
  name: string;
  extra: number;
}

export interface CustomizationGroup {
  label: string;
  type: 'single' | 'multi';
  choices: CustomizationChoice[];
}

export interface MenuItem {
  id: number;
  name: string;
  category: ItemCategory;
  description: string;
  price: number;
  image: string;
  video?: string;
  customizations?: CustomizationGroup[];
}

export interface CartItem extends MenuItem {
  cartKey: string;
  customSummary: string;
  qty: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  orderType: string;
  address: string;
  payment: string;
}

export interface ReceiptData extends CustomerDetails {
  orderId: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  serviceFee: number;
  total: number;
}

export type ThemeMode = 'dark' | 'light';
