import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export default function ArtisanCard({ artisan, onBook }) {
  const { navigate } = useContext(AppContext);

  return (
    <div className="glass artisan-card animate-fade-in">
      <div>
        {/* Card Header: Avatar & Title Info */}
        <div className="artisan-card-header">
          <div className="artisan-avatar-container">
            <img 
              src={artisan.avatar} 
              alt={artisan.name} 
              className="artisan-avatar"
            />
            <span className="online-dot"></span>
          </div>
          
          <div className="artisan-meta">
            <div className="artisan-title-row">
              <h3 className="artisan-name">{artisan.name}</h3>
              <span className="artisan-rate">₦{artisan.hourlyRate.toLocaleString()}<span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>/hr</span></span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
              <span className="artisan-category-tag">{artisan.category}</span>
              <div className="rating-row" style={{ margin: 0 }}>
                <span className="star-icon">★</span>
                <span className="rating-num">{artisan.rating}</span>
                <span className="rating-count">({artisan.reviewsCount})</span>
              </div>
            </div>
          </div>
        </div>

        {/* VeriWork Badges */}
        <div className="badge-container" style={{ marginBottom: '12px' }}>
          {artisan.verification.identity ? (
            <span className="veri-badge id" title="Identity (NIN/BVN) Verified">🆔 Identity</span>
          ) : (
            <span className="veri-badge unverified">🆔 Unverified</span>
          )}
          {artisan.verification.skill ? (
            <span className="veri-badge skill" title="Practical Skill Audited">🛠️ Audited</span>
          ) : (
            <span className="veri-badge unverified">🛠️ Audited</span>
          )}
          {artisan.verification.guarantor ? (
            <span className="veri-badge guarantor" title="Guarantor Verified">🤝 Guarantor</span>
          ) : (
            <span className="veri-badge unverified">🤝 Guarantor</span>
          )}
        </div>

        {/* Bio */}
        <p className="artisan-bio">{artisan.bio}</p>

        {/* Skills preview */}
        <div className="tag-list" style={{ marginTop: '0', marginBottom: '16px' }}>
          {artisan.skills.slice(0, 3).map((skill, idx) => (
            <span key={idx} className="tag-item" style={{ fontSize: '0.72rem', padding: '2px 6px' }}>{skill}</span>
          ))}
          {artisan.skills.length > 3 && (
            <span className="tag-item" style={{ fontSize: '0.72rem', padding: '2px 6px', color: 'var(--primary)' }}>
              +{artisan.skills.length - 3} more
            </span>
          )}
        </div>
      </div>

      <div>
        {/* Location */}
        <div className="artisan-location">
          <span>📍</span> {artisan.location}
        </div>

        {/* Footer actions */}
        <div className="artisan-card-footer">
          <button 
            className="btn btn-secondary"
            onClick={() => navigate('profile', artisan.id)}
            style={{ width: '48%', padding: '8px 12px', fontSize: '0.82rem' }}
          >
            Details
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => onBook(artisan)}
            style={{ width: '48%', padding: '8px 12px', fontSize: '0.82rem' }}
          >
            Book Oga
          </button>
        </div>
      </div>
    </div>
  );
}
