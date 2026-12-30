'use client';

import { useMemo, useState } from 'react';
import { cafeMenuItems, MENU_CATEGORIES } from '@/lib/menu-data';
import { MenuCategory, MenuItem } from '@/lib/types';
import MenuCard from './MenuCard';

interface MenuSectionProps {
  onCustomize: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

// Menu section with filter & search (corresponding to temp/js/filter.js + search.js + menu-render.js)
export default function MenuSection({ onCustomize, onQuickAdd }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return cafeMenuItems.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section className="menu-column" id="menu">
      <div className="menu-top">
        <div>
          <h2 className="section-title">Our Café Menu</h2>
          <p className="section-subtitle">Filter by category or search for your favorite brew.</p>
        </div>
        <input
          type="text"
          id="searchInput"
          className="search-input"
          placeholder="Search coffee, tea..."
          aria-label="Search menu"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="menu-controls">
        <div className="filter-buttons" id="filterButtons">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category.value}
              className={`filter-btn${activeCategory === category.value ? ' active' : ''}`}
              type="button"
              onClick={() => setActiveCategory(category.value)}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {filteredItems.length > 0 ? (
        <div className="food-grid" id="menuGrid">
          {filteredItems.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              onCustomize={onCustomize}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      ) : (
        <p id="noResults" className="no-results">
          No items found matching your search.
        </p>
      )}
    </section>
  );
}
