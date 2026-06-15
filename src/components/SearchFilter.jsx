import React from 'react';
import { categories, locations } from '../data/mockData';

export default function SearchFilter({
  searchQuery, setSearchQuery,
  selectedCategory, setSelectedCategory,
  selectedLocation, setSelectedLocation,
  minRating, setMinRating,
  verificationFilter, setVerificationFilter
}) {
  return (
    <div style={{ margin: '0 24px 32px 24px' }}>
      {/* Category selector grid */}
      <div className="category-grid">
        <div 
          className={`category-card ${selectedCategory === null ? 'active' : ''}`}
          onClick={() => setSelectedCategory(null)}
        >
          <span className="category-icon">🌟</span>
          <span className="category-name">All Services</span>
        </div>
        {categories.map((cat, i) => (
          <div 
            key={i}
            className={`category-card ${selectedCategory === cat.name ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.name)}
          >
            <span className="category-icon">{cat.icon}</span>
            <span className="category-name">{cat.name}s</span>
          </div>
        ))}
      </div>

      {/* Advanced search inputs panel */}
      <div className="glass" style={{
        padding: '24px',
        border: '1px solid var(--glass-border)',
        borderRadius: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        <div className="search-filter-panel">
          {/* Text search */}
          <div style={{ position: 'relative' }}>
            <input 
              type="text"
              placeholder="Search artisans by name or skill (e.g. Inverter, WAEC, Plumber)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '40px' }}
            />
            <span style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)'
            }}>🔍</span>
          </div>

          {/* Location dropdown */}
          <select 
            value={selectedLocation || ''} 
            onChange={(e) => setSelectedLocation(e.target.value || null)}
            className="form-select"
            style={{ minWidth: '180px' }}
          >
            <option value="">🌍 All Locations</option>
            {locations.map((loc, i) => (
              <option key={i} value={loc}>{loc}</option>
            ))}
          </select>

          {/* Min rating */}
          <select
            value={minRating}
            onChange={(e) => setMinRating(parseFloat(e.target.value))}
            className="form-select"
            style={{ minWidth: '140px' }}
          >
            <option value="0">⭐ All Ratings</option>
            <option value="4.5">⭐ 4.5+ Stars</option>
            <option value="4.8">⭐ 4.8+ Stars</option>
          </select>
        </div>

        {/* Verification badges quick filter */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          fontSize: '0.85rem',
          borderTop: '1px solid var(--border-color)',
          paddingTop: '16px'
        }}>
          <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Filter VeriWork Status:</span>
          
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
            <input 
              type="checkbox"
              checked={verificationFilter.identity}
              onChange={(e) => setVerificationFilter(prev => ({ ...prev, identity: e.target.checked }))}
              style={{ accentColor: 'var(--primary)' }}
            />
            <span className="veri-badge id">🆔 Identity (NIN/BVN)</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
            <input 
              type="checkbox"
              checked={verificationFilter.skill}
              onChange={(e) => setVerificationFilter(prev => ({ ...prev, skill: e.target.checked }))}
              style={{ accentColor: 'var(--primary)' }}
            />
            <span className="veri-badge skill">🛠️ Practical Skill Audit</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
            <input 
              type="checkbox"
              checked={verificationFilter.guarantor}
              onChange={(e) => setVerificationFilter(prev => ({ ...prev, guarantor: e.target.checked }))}
              style={{ accentColor: 'var(--primary)' }}
            />
            <span className="veri-badge guarantor">🤝 Local Guarantor</span>
          </label>
        </div>
      </div>
    </div>
  );
}
