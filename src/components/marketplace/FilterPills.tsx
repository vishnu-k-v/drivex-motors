import React from 'react';
import { FilterCategory } from '../../types/vehicle';

interface FilterPillsProps {
  selectedCategory: FilterCategory;
  onSelectCategory: (category: FilterCategory) => void;
}

export const FilterPills: React.FC<FilterPillsProps> = ({
  selectedCategory,
  onSelectCategory
}) => {
  const categories: FilterCategory[] = [
    'All',
    'SUVs',
    'Under $20k',
    'Electric/Hybrid',
    'Sedans',
    'Sports'
  ];

  return (
    <div
      className="hide-scrollbar"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        overflowX: 'auto',
        padding: '0.25rem 0',
        marginBottom: '1rem',
        whiteSpace: 'nowrap',
        WebkitOverflowScrolling: 'touch'
      }}
    >
      {categories.map(category => {
        const isSelected = selectedCategory === category;
        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            style={{
              padding: '0.45rem 0.9rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
              border: isSelected ? '1px solid var(--primary-cobalt)' : '1px solid var(--border-subtle)',
              backgroundColor: isSelected ? 'var(--primary-cobalt)' : 'var(--bg-surface)',
              color: isSelected ? '#FFFFFF' : 'var(--text-secondary)',
              boxShadow: isSelected ? '0 2px 8px rgba(37, 99, 235, 0.25)' : 'var(--shadow-sm)',
              transition: 'all 0.2s ease',
              flexShrink: 0
            }}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};
