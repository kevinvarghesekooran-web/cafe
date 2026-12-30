import { MenuCategory, MenuItem } from './types';

export const MENU_CATEGORIES: { value: MenuCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'coffee', label: 'Coffee' },
  { value: 'tea', label: 'Tea & Matcha' },
  { value: 'bakery', label: 'Bakery' },
  { value: 'snacks', label: 'Sandwiches & Snacks' }
];

// Café menu items data (corresponding to temp/js/menu-data.js)
export const cafeMenuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Classic Cappuccino',
    category: 'coffee',
    description: 'Rich espresso topped with velvety steamed milk and thick foam.',
    price: 160,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80',
    video: '/videos/cappuccino.mp4',
    customizations: [
      {
        label: 'Cup Size',
        type: 'single',
        choices: [
          { name: 'Regular (240ml)', extra: 0 },
          { name: 'Large (350ml)', extra: 40 }
        ]
      },
      {
        label: 'Milk Choice',
        type: 'single',
        choices: [
          { name: 'Whole Milk', extra: 0 },
          { name: 'Oat Milk', extra: 35 },
          { name: 'Almond Milk', extra: 35 }
        ]
      },
      {
        label: 'Serving Style',
        type: 'single',
        choices: [
          { name: 'Hot Ceramic Mug', extra: 0 },
          { name: 'Takeaway Cup + Lid', extra: 0 }
        ]
      }
    ]
  },
  {
    id: 2,
    name: 'Iced Caramel Latte',
    category: 'coffee',
    description: 'Chilled espresso poured over milk, ice, and golden caramel syrup.',
    price: 190,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-pouring-coffee-into-a-glass-with-ice-42920-large.mp4',
    customizations: [
      {
        label: 'Ice Level',
        type: 'single',
        choices: [
          { name: 'Regular Ice', extra: 0 },
          { name: 'Light Ice', extra: 0 },
          { name: 'Extra Ice', extra: 0 }
        ]
      },
      {
        label: 'Toppings',
        type: 'multi',
        choices: [
          { name: 'Whipped Cream', extra: 25 },
          { name: 'Extra Caramel Drizzle', extra: 20 }
        ]
      }
    ]
  },
  {
    id: 3,
    name: 'Cold Brew Tonic',
    category: 'coffee',
    description: 'Slow-steeped cold brew over sparkling tonic water and orange peel.',
    price: 210,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-pouring-coffee-into-a-glass-with-ice-42920-large.mp4',
    customizations: [
      {
        label: 'Citrus Garnish',
        type: 'single',
        choices: [
          { name: 'Fresh Orange Peel', extra: 0 },
          { name: 'Lime Wheel & Mint', extra: 15 }
        ]
      },
      {
        label: 'Sweetness',
        type: 'single',
        choices: [
          { name: 'Unsweetened', extra: 0 },
          { name: 'Light Honey Syrup', extra: 15 }
        ]
      }
    ]
  },
  {
    id: 4,
    name: 'Iced Matcha Latte',
    category: 'tea',
    description: 'Ceremonial-grade Japanese matcha whisked with chilled creamy milk.',
    price: 220,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-pouring-milk-into-a-cup-of-coffee-42921-large.mp4',
    customizations: [
      {
        label: 'Serving Style',
        type: 'single',
        choices: [
          { name: 'Iced Tall Glass', extra: 0 },
          { name: 'Hot Whisked Bowl', extra: 0 }
        ]
      },
      {
        label: 'Milk Choice',
        type: 'single',
        choices: [
          { name: 'Whole Milk', extra: 0 },
          { name: 'Oat Milk', extra: 35 },
          { name: 'Soy Milk', extra: 30 }
        ]
      }
    ]
  },
  {
    id: 5,
    name: 'Spiced Masala Chai',
    category: 'tea',
    description: 'Assam black tea simmered with cardamom, ginger, clove, and milk.',
    price: 110,
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=600&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-pouring-hot-tea-into-a-cup-42922-large.mp4',
    customizations: [
      {
        label: 'Serving Vessel',
        type: 'single',
        choices: [
          { name: 'Traditional Kulhad (Clay Cup)', extra: 10 },
          { name: 'Glass Tumbler', extra: 0 }
        ]
      },
      {
        label: 'Sugar Level',
        type: 'single',
        choices: [
          { name: 'Regular Sugar', extra: 0 },
          { name: 'Less Sugar', extra: 0 },
          { name: 'No Sugar', extra: 0 }
        ]
      }
    ]
  },
  {
    id: 6,
    name: 'Butter Croissant',
    category: 'bakery',
    description: 'Flaky, golden-brown French pastry baked fresh every morning.',
    price: 130,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-freshly-baked-croissant-42923-large.mp4',
    customizations: [
      {
        label: 'Serving Preference',
        type: 'single',
        choices: [
          { name: 'Warm & Oven-Crisped', extra: 0 },
          { name: 'Room Temperature', extra: 0 }
        ]
      },
      {
        label: 'Side Accompaniment',
        type: 'single',
        choices: [
          { name: 'Plain (No Spread)', extra: 0 },
          { name: 'Whipped Butter & Berry Jam', extra: 25 },
          { name: 'Warm Chocolate Dip', extra: 30 }
        ]
      }
    ]
  },
  {
    id: 7,
    name: 'Blueberry Muffin',
    category: 'bakery',
    description: 'Soft vanilla crumb muffin bursting with juicy blueberries.',
    price: 140,
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=600&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-freshly-baked-croissant-42923-large.mp4',
    customizations: [
      {
        label: 'Serving Style',
        type: 'single',
        choices: [
          { name: 'Fresh Baked (As Is)', extra: 0 },
          { name: 'Warmed with Salted Butter', extra: 20 }
        ]
      }
    ]
  },
  {
    id: 8,
    name: 'Chocolate Fudge Brownie',
    category: 'bakery',
    description: 'Warm, dense dark chocolate brownie with a glossy crackle top.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-pouring-chocolate-sauce-over-a-dessert-42924-large.mp4',
    customizations: [
      {
        label: 'Serving Style',
        type: 'single',
        choices: [
          { name: 'Warm Brownie Only', extra: 0 },
          { name: 'A la Mode (Vanilla Ice Cream Scoop)', extra: 55 }
        ]
      },
      {
        label: 'Drizzle',
        type: 'single',
        choices: [
          { name: 'Hot Dark Fudge', extra: 20 },
          { name: 'No Drizzle', extra: 0 }
        ]
      }
    ]
  },
  {
    id: 9,
    name: 'Avocado Sourdough Toast',
    category: 'snacks',
    description: 'Toasted sourdough topped with smashed avocado, chili flakes, and herbs.',
    price: 240,
    image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=600&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-making-avocado-toast-in-a-kitchen-42925-large.mp4',
    customizations: [
      {
        label: 'Serving Cut',
        type: 'single',
        choices: [
          { name: 'Whole Artisanal Slice', extra: 0 },
          { name: 'Cut in Half (Easy Share)', extra: 0 }
        ]
      },
      {
        label: 'Add-Ons',
        type: 'multi',
        choices: [
          { name: 'Poached Egg', extra: 45 },
          { name: 'Crumbled Feta Cheese', extra: 40 }
        ]
      }
    ]
  },
  {
    id: 10,
    name: 'Grilled Pesto Panini',
    category: 'snacks',
    description: 'Pressed panini with basil pesto, mozzarella, and roasted tomatoes.',
    price: 230,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-making-avocado-toast-in-a-kitchen-42925-large.mp4',
    customizations: [
      {
        label: 'Serving Side',
        type: 'single',
        choices: [
          { name: 'Served with House Chips', extra: 0 },
          { name: 'Served with Side Green Salad', extra: 25 }
        ]
      },
      {
        label: 'Toast Level',
        type: 'single',
        choices: [
          { name: 'Golden Pressed', extra: 0 },
          { name: 'Extra Crispy', extra: 0 }
        ]
      }
    ]
  }
];
