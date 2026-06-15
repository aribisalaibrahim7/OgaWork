import React, { useState, useContext } from 'react';
import { AppContext, AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SearchFilter from './components/SearchFilter';
import ArtisanCard from './components/ArtisanCard';
import BookingModal from './components/BookingModal';
import PaystackModal from './components/PaystackModal';
import ChatWindow from './components/ChatWindow';
import Dashboard from './components/Dashboard';
import JobFeed from './components/JobFeed';

function MainApp() {
  const { 
    view, selectedArtisanId, artisans, navigate, role
  } = useContext(AppContext);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [minRating, setMinRating] = useState(0);
  const [verificationFilter, setVerificationFilter] = useState({
    identity: false,
    skill: false,
    guarantor: false
  });

  // Modal State for Booking
  const [bookingArtisan, setBookingArtisan] = useState(null);

  // Active Artisan for profile page
  const currentArtisanProfile = artisans.find(a => a.id === selectedArtisanId);

  // Filter logic for explore view
  const filteredArtisans = artisans.filter(artisan => {
    // 1. Text search (name or skills)
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      const nameMatch = artisan.name.toLowerCase().includes(query);
      const skillMatch = artisan.skills.some(skill => skill.toLowerCase().includes(query));
      if (!nameMatch && !skillMatch) return false;
    }

    // 2. Category
    if (selectedCategory && artisan.category !== selectedCategory) return false;

    // 3. Location
    if (selectedLocation && artisan.location !== selectedLocation) return false;

    // 4. Min Rating
    if (artisan.rating < minRating) return false;

    // 5. Verification checks
    if (verificationFilter.identity && !artisan.verification.identity) return false;
    if (verificationFilter.skill && !artisan.verification.skill) return false;
    if (verificationFilter.guarantor && !artisan.verification.guarantor) return false;

    return true;
  });

  return (
    <div className="app-container">
      {/* Navigation Header */}
      <Navbar />

      {/* Main View Router */}
      <main className="main-content">
        
        {view === 'explore' && (
          role === 'artisan' ? (
            <JobFeed />
          ) : (
            <div className="animate-fade-in">
              {/* Header Hero */}
            <Hero />

            {/* Filter controls */}
            <SearchFilter 
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
              minRating={minRating}
              setMinRating={setMinRating}
              verificationFilter={verificationFilter}
              setVerificationFilter={setVerificationFilter}
            />

            {/* Grid listings */}
            <div style={{ margin: '0 24px' }}>
              <h2 style={{ fontFamily: 'Outfit', fontSize: '1.4rem', marginBottom: '20px' }}>
                {selectedCategory ? `${selectedCategory}s` : "All Artisans"} in Lagos & Abuja
              </h2>

              {filteredArtisans.length === 0 ? (
                <div className="glass" style={{ padding: '60px', textAlign: 'center', border: '1px solid var(--border-color)' }}>
                  <span style={{ fontSize: '2.5rem' }}>🔍</span>
                  <h3 style={{ marginTop: '16px', marginBottom: '8px' }}>No Oga matches your filters</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>Try broadening your search keyword or clearing the filters.</p>
                </div>
              ) : (
                <div className="artisan-grid">
                  {filteredArtisans.map(artisan => (
                    <ArtisanCard 
                      key={artisan.id} 
                      artisan={artisan} 
                      onBook={(a) => setBookingArtisan(a)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
          )
        )}

        {view === 'profile' && currentArtisanProfile && (
          <div className="glass animate-fade-in" style={{ padding: '32px', margin: '0 24px', border: '1px solid var(--border-color)' }}>
            
            {/* Back Button */}
            <button 
              className="btn btn-secondary" 
              style={{ padding: '6px 12px', fontSize: '0.8rem', marginBottom: '24px' }}
              onClick={() => navigate('explore')}
            >
              ← Back to Explore
            </button>

            {/* Profile Header section */}
            <div className="profile-header">
              <img 
                src={currentArtisanProfile.avatar} 
                alt={currentArtisanProfile.name} 
                className="profile-avatar-large"
              />
              <div className="profile-meta-details">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="artisan-category-tag" style={{ fontSize: '0.8rem', padding: '4px 10px' }}>
                    {currentArtisanProfile.category}
                  </span>
                  
                  {/* Rating stats */}
                  <div className="rating-row" style={{ margin: 0 }}>
                    <span className="star-icon">★</span>
                    <strong style={{ color: 'var(--text-primary)' }}>{currentArtisanProfile.rating}</strong>
                    <span style={{ color: 'var(--text-muted)' }}>({currentArtisanProfile.reviewsCount} reviews)</span>
                  </div>
                </div>

                <h1 style={{ fontSize: '2.2rem', fontFamily: 'Outfit', fontWeight: '800' }}>
                  Oga {currentArtisanProfile.name}
                </h1>
                
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  📍 Based in <strong>{currentArtisanProfile.location}</strong> | Rate: <strong style={{ color: 'var(--primary)' }}>₦{currentArtisanProfile.hourlyRate.toLocaleString()}/hr</strong>
                </p>

                {/* VeriWork badging detailed view */}
                <div className="badge-container" style={{ margin: '8px 0' }}>
                  {currentArtisanProfile.verification.identity ? (
                    <span className="veri-badge id" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>✓ NIN/BVN Identity Verified</span>
                  ) : (
                    <span className="veri-badge unverified" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>Identity Unverified</span>
                  )}
                  {currentArtisanProfile.verification.skill ? (
                    <span className="veri-badge skill" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>✓ Practical Skill Audited</span>
                  ) : (
                    <span className="veri-badge unverified" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>Skill Audit Pending</span>
                  )}
                  {currentArtisanProfile.verification.guarantor ? (
                    <span className="veri-badge guarantor" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>✓ Local Guarantor Confirmed</span>
                  ) : (
                    <span className="veri-badge unverified" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>Guarantor Unverified</span>
                  )}
                </div>

                {/* Actions */}
                <div className="profile-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={() => setBookingArtisan(currentArtisanProfile)}
                  >
                    ⚡ Book Service
                  </button>
                  <button 
                    className="btn btn-secondary"
                    onClick={() => {
                      // Navigate to chat and create chat thread if it doesn't exist
                      navigate('chat', currentArtisanProfile.id);
                    }}
                  >
                    💬 Chat & Negotiate
                  </button>
                </div>
              </div>
            </div>

            {/* Profile Content Body Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px', borderTop: '1px solid var(--border-color)', paddingTop: '32px' }}>
              <div>
                {/* Bio */}
                <h3 style={{ fontFamily: 'Outfit', fontSize: '1.2rem', marginBottom: '12px' }}>About Oga</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.95rem', lineHeight: '1.7' }}>
                  {currentArtisanProfile.bio}
                </p>

                {/* Skills detailed */}
                <h3 style={{ fontFamily: 'Outfit', fontSize: '1.2rem', marginBottom: '12px' }}>Specialized Skills</h3>
                <div className="tag-list" style={{ marginBottom: '28px' }}>
                  {currentArtisanProfile.skills.map((skill, idx) => (
                    <span key={idx} className="tag-item">{skill}</span>
                  ))}
                </div>

                {/* Portfolio */}
                <h3 style={{ fontFamily: 'Outfit', fontSize: '1.2rem', marginBottom: '12px' }}>Project Portfolio</h3>
                {currentArtisanProfile.portfolio.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No portfolio entries uploaded yet.</p>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                    {currentArtisanProfile.portfolio.map((port, idx) => (
                      <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '16px' }}>
                        <h4 style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '6px' }}>{port.title}</h4>
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{port.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Reviews */}
                <h3 style={{ fontFamily: 'Outfit', fontSize: '1.2rem', marginBottom: '16px' }}>
                  Customer Reviews ({currentArtisanProfile.reviewsCount})
                </h3>
                {currentArtisanProfile.reviews.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No reviews yet. Be the first to book and review!</p>
                ) : (
                  currentArtisanProfile.reviews.map((rev) => (
                    <div key={rev.id} className="review-item-card">
                      <div className="review-item-header">
                        <div>
                          <span className="review-item-user">{rev.userName}</span>
                          <div className="rating-row" style={{ display: 'inline-flex', marginLeft: '12px' }}>
                            {Array.from({ length: rev.rating }).map((_, i) => (
                              <span key={i} className="star-icon">★</span>
                            ))}
                          </div>
                        </div>
                        <span className="review-item-date">{rev.date}</span>
                      </div>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>"{rev.comment}"</p>
                      {rev.tags && rev.tags.length > 0 && (
                        <div className="review-tags">
                          {rev.tags.map((tag, idx) => (
                            <span key={idx} className="review-tag-pill">{tag}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

              {/* Trust badges explained */}
              <div>
                <div style={{ background: 'rgba(34, 197, 94, 0.04)', border: '1px solid rgba(34, 197, 94, 0.15)', borderRadius: '16px', padding: '20px' }}>
                  <h3 style={{ fontFamily: 'Outfit', fontSize: '1rem', color: 'var(--primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>🛡️</span> VeriWork Shield Protected
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    Oga {currentArtisanProfile.name} is fully onboarded onto our secure network. 
                    Your payment remains locked safely in escrow and will only be released to them after the job is completely finished.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'chat' && <ChatWindow />}

        {view === 'dashboard' && <Dashboard />}

      </main>

      {/* Booking Form Overlay Modal */}
      {bookingArtisan && (
        <BookingModal 
          artisan={bookingArtisan} 
          onClose={() => setBookingArtisan(null)}
        />
      )}

      {/* Paystack Checkout Gateway Modal */}
      <PaystackModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
