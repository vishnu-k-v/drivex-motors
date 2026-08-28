import React from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';

interface SearchBarProps {
  keyword: string;
  onKeywordChange: (val: string) => void;
  onOpenFilterDrawer: () => void;
  activeFilterCount: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  keyword,
  onKeywordChange,
  onOpenFilterDrawer,
  activeFilterCount
}) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
      {/* Instant Search Input */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: '0.55rem 0.85rem',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <Search size={18} color="var(--text-muted)" />
        <input
          type="text"
          value={keyword}
          onChange={e => onKeywordChange(e.target.value)}
          placeholder="Search Make, Model, or Keyword..."
          style={{
            border: 'none',
            outline: 'none',
            background: 'transparent',
            width: '100%',
            fontSize: '0.875rem',
            color: 'var(--text-primary)',
            fontFamily: 'inherit'
          }}
        />
        {keyword && (
          <button
            onClick={() => onKeywordChange('')}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              color: 'var(--text-muted)'
            }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Advanced Filter Modal Trigger Button */}
      <button
        onClick={onOpenFilterDrawer}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '42px',
          height: '42px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: activeFilterCount > 0 ? 'var(--primary-cobalt)' : 'var(--bg-surface)',
          color: activeFilterCount > 0 ? '#FFFFFF' : 'var(--text-secondary)',
          border: activeFilterCount > 0 ? '1px solid var(--primary-cobalt)' : '1px solid var(--border-subtle)',
          cursor: 'pointer',
          position: 'relative',
          boxShadow: 'var(--shadow-sm)',
          flexShrink: 0
        }}
        title="Open Filter Drawer"
      >
        <SlidersHorizontal size={18} />
        {activeFilterCount > 0 && (
          <span
            style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              backgroundColor: '#EF4444',
              color: '#FFFFFF',
              fontSize: '0.65rem',
              fontWeight: 800,
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid #FFFFFF'
            }}
          >
            {activeFilterCount}
          </span>
        )}
      </button>
    </div>
  );
};
