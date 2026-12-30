import type { Metadata } from 'next';

// Import CSS modules in the exact dependency order from temp/index.html
import '@/styles/variables.css';
import '@/styles/reset.css';
import '@/styles/layout.css';
import '@/styles/typography.css';
import '@/styles/buttons.css';
import '@/styles/forms.css';
import '@/styles/navbar.css';
import '@/styles/hero.css';
import '@/styles/cards.css';
import '@/styles/menu.css';
import '@/styles/cart.css';
import '@/styles/receipt.css';
import '@/styles/modal.css';
import '@/styles/toast.css';
import '@/styles/footer.css';
import '@/styles/responsive.css';
import '@/styles/print.css';

export const metadata: Metadata = {
  title: 'Bean & Bloom Café | Order Online',
  description:
    'Order handcrafted espresso, ceremonial matcha, sourdough sandwiches, and warm pastries from one page.'
};

// Inline script runs before first paint to avoid a theme flash (mirrors temp/js/theme.js)
const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem('theme');
    document.documentElement.dataset.theme = saved || 'dark';
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
  }
})();
`;

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@600;700&family=Lato:wght@400;700&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
