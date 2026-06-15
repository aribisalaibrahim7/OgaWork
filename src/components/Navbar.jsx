import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export default function Navbar() {
  const { 
    role, setRole, 
    clientWallet, artisanWallet, 
    escrowBalance, 
    view, navigate, 
    bookings, chats 
  } = useContext(AppContext);

  const activeBookingsCount = bookings.filter(b =>
    b.status === 'pending' || b.status === 'accepted'
  ).length;

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 100, width: '100%' }}>
      {/* Dev Switcher Toolbar */}
      <div className="role-switcher-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Simulation Control Panel:</span>
          <div className={`role-badge ${role}`}>
            <span style={{
              width: '8px', 
              height: '8px', 
              borderRadius: '50%', 
              background: 'currentColor', 
              display: 'inline-block'
            }}></span>
            {role === 'client' ? 'Client Mode' : 'Artisan Mode'}
          </div>
          <button className="toggle-btn" onClick={() => setRole(role === 'client' ? 'artisan' : 'client')}>
            🔄 Switch to {role === 'client' ? 'Artisan' : 'Client'}
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {role === 'client' ? (
            <div className="wallet-pill">
              <span className="label">My Wallet:</span>
              <span className="amount">₦{clientWallet.toLocaleString()}</span>
            </div>
          ) : (
            <div className="wallet-pill">
              <span className="label">Oga Earnings:</span>
              <span className="amount">₦{artisanWallet.toLocaleString()}</span>
            </div>
          )}
          
          {escrowBalance > 0 && (
            <div className="wallet-pill" style={{ border: '1px solid var(--accent-gold)' }}>
              <span className="label" style={{ color: 'var(--accent-gold)' }}>OgaHold Escrow:</span>
              <span className="escrow-amount">₦{escrowBalance.toLocaleString()}</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Branding Navigation */}
      <nav className="glass" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 24px',
        margin: '12px 24px 0 24px',
        borderRadius: '16px',
        border: '1px solid var(--glass-border)'
      }}>
        {/* Logo */}
        <div 
          onClick={() => navigate('explore')} 
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <span style={{ 
            fontSize: '1.6rem', 
            background: 'linear-gradient(135deg, var(--primary), #60a5fa)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontFamily: 'Outfit',
            fontWeight: '800'
          }}>
            OgaWork<span style={{ color: 'var(--primary)', WebkitTextFillColor: 'var(--primary)' }}>.ng</span>
          </span>
          <span style={{
            fontSize: '0.65rem',
            background: 'var(--primary-glow)',
            color: 'var(--primary)',
            padding: '2px 6px',
            borderRadius: '4px',
            fontWeight: 'bold',
            letterSpacing: '0.05em',
            textTransform: 'uppercase'
          }}>
            Instant Pay
          </span>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className={`btn ${view === 'explore' || view === 'profile' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => navigate('explore')}
            style={{ padding: '8px 16px', fontSize: '0.85rem' }}
          >
            🔍 Explore Ogas
          </button>
          
          <button 
            className={`btn ${view === 'dashboard' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => navigate('dashboard')}
            style={{ padding: '8px 16px', fontSize: '0.85rem', position: 'relative' }}
          >
            📋 Dashboard
            {activeBookingsCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-5px',
                right: '-5px',
                background: 'var(--accent-gold)',
                color: '#000000',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                fontSize: '0.7rem',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {activeBookingsCount}
              </span>
            )}
          </button>

          <button 
            className={`btn ${view === 'chat' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => navigate('chat')}
            style={{ padding: '8px 16px', fontSize: '0.85rem' }}
          >
            💬 Chat
          </button>
        </div>
      </nav>
    </header>
  );
}
