import React from 'react';

export default function Hero() {
  return (
    <div className="glass animate-fade-in" style={{
      padding: '48px 32px',
      margin: '12px 24px 32px 24px',
      borderRadius: '24px',
      border: '1px solid var(--glass-border)',
      background: 'linear-gradient(135deg, rgba(13, 17, 28, 0.85), rgba(20, 83, 45, 0.15))',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Visual background lights */}
      <div style={{
        position: 'absolute',
        width: '250px',
        height: '250px',
        background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)',
        top: '-50px',
        right: '-50px',
        zIndex: 0,
        pointerEvents: 'none'
      }}></div>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px' }}>
        <h1 style={{ 
          fontSize: '2.8rem', 
          lineHeight: '1.2', 
          marginBottom: '16px',
          fontFamily: 'Outfit',
          fontWeight: '800'
        }}>
          Find Verified <span style={{ color: 'var(--primary)' }}>Ogas</span>.<br />
          No Disappointments. Secured Escrow.
        </h1>
        
        <p style={{ 
          fontSize: '1.1rem', 
          color: 'var(--text-secondary)', 
          marginBottom: '32px',
          maxWidth: '680px',
          lineHeight: '1.7'
        }}>
          Tired of artisans taking money and disappearing, or doing substandard jobs? 
          <strong> OgaWork</strong> connects you with thoroughly audited electricians, plumbers, tutors, and mechanics. 
          Your money remains secured in <strong>OgaHold Escrow</strong> and is only released when you confirm the job is well done.
        </p>

        {/* VeriWork Pillars */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '20px',
          marginBottom: '32px'
        }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '1.5rem' }}>🆔</span>
            <div>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '4px', color: '#60a5fa' }}>NIN/BVN Verified</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Every artisan's identity is cross-referenced with government databases.</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '1.5rem' }}>🛠️</span>
            <div>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '4px', color: '#af7ac5' }}>Practical Skill Audited</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Hands-on tests verify skill competency before listing.</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '1.5rem' }}>🤝</span>
            <div>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '4px', color: '#2ecc71' }}>Local Guarantors</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Backed by registered business owners or community leaders.</p>
            </div>
          </div>
        </div>

        {/* Platform Stats */}
        <div style={{ 
          display: 'flex', 
          gap: '24px', 
          borderTop: '1px solid var(--border-color)', 
          paddingTop: '24px',
          flexWrap: 'wrap'
        }}>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)' }}>100%</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Verified Artisans</div>
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)' }}>₦0.00</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Lost to Disappointments</div>
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--accent-gold)' }}>4.8★</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Average Job Rating</div>
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#60a5fa' }}>Lagos & Abuja</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Active Coverage</div>
          </div>
        </div>
      </div>
    </div>
  );
}
