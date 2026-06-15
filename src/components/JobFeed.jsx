import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { categories, locations } from '../data/mockData';

export default function JobFeed() {
  const { jobs, claimJob, navigate } = useContext(AppContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);

  // Filter out jobs that have already been claimed
  const availableJobs = jobs.filter(j => j.status !== 'claimed');

  const filteredJobs = availableJobs.filter(job => {
    // 1. Text Search
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      const titleMatch = job.title.toLowerCase().includes(q);
      const descMatch = job.description.toLowerCase().includes(q);
      if (!titleMatch && !descMatch) return false;
    }

    // 2. Category
    if (selectedCategory && job.category !== selectedCategory) return false;

    // 3. Location
    if (selectedLocation && job.location !== selectedLocation) return false;

    return true;
  });

  const handleClaim = (job) => {
    if (window.confirm(`Are you sure you want to accept this job: "${job.title}" for ₦${job.budget.toLocaleString()}?`)) {
      claimJob(job.id);
      alert(`Job Claimed! Payout of ₦${job.budget.toLocaleString()} has been settled instantly in your wallet. A chat thread has been initialized on your dashboard. Check your wallet balance!`);
      navigate('dashboard');
    }
  };

  return (
    <div className="animate-fade-in" style={{ padding: '0 24px' }}>
      
      {/* Artisan Welcome Banner */}
      <div className="glass" style={{
        padding: '32px',
        marginBottom: '32px',
        borderRadius: '20px',
        background: 'linear-gradient(135deg, rgba(13, 17, 28, 0.85), rgba(34, 197, 94, 0.12))',
        border: '1px solid var(--border-color)',
        position: 'relative'
      }}>
        <h1 style={{ fontSize: '2.2rem', fontFamily: 'Outfit', fontWeight: '800', marginBottom: '8px' }}>
          Oga Work Board 🛠️
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '650px' }}>
          Welcome back, **Oga Tunde Balogun**. Below is a live feed of job offers posted by clients in Lagos & Abuja. 
          Claim any job that fits your skills to start active communication and escrow protection.
        </p>
      </div>

      {/* Category selector grid */}
      <div className="category-grid">
        <div 
          className={`category-card ${selectedCategory === null ? 'active' : ''}`}
          onClick={() => setSelectedCategory(null)}
        >
          <span className="category-icon">📋</span>
          <span className="category-name">All Jobs</span>
        </div>
        {categories.map((cat, i) => (
          <div 
            key={i}
            className={`category-card ${selectedCategory === cat.name ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.name)}
          >
            <span className="category-icon">{cat.icon}</span>
            <span className="category-name">{cat.name} Jobs</span>
          </div>
        ))}
      </div>

      {/* Filter panel */}
      <div className="glass" style={{
        padding: '20px',
        borderRadius: '16px',
        border: '1px solid var(--border-color)',
        marginBottom: '32px',
        display: 'grid',
        gridTemplateColumns: '1fr auto',
        gap: '16px'
      }}>
        {/* Search Input */}
        <div style={{ position: 'relative' }}>
          <input 
            type="text"
            placeholder="Search job keyword (e.g. leaking, tutor, wiring)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '40px' }}
          />
          <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>🔍</span>
        </div>

        {/* Location Dropdown */}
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
      </div>

      {/* Job list grid */}
      <div>
        <h2 style={{ fontFamily: 'Outfit', fontSize: '1.4rem', marginBottom: '20px' }}>
          {selectedCategory ? `${selectedCategory} Jobs` : "All Available Jobs"} ({filteredJobs.length})
        </h2>

        {filteredJobs.length === 0 ? (
          <div className="glass" style={{ padding: '60px', textAlign: 'center', border: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '2.5rem' }}>💼</span>
            <h3 style={{ marginTop: '16px', marginBottom: '8px' }}>No jobs available right now</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Check back later or try clearing your filters.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {filteredJobs.map((job) => (
              <div 
                key={job.id} 
                className="glass animate-fade-in" 
                style={{ 
                  padding: '24px', 
                  borderRadius: '16px', 
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '24px',
                  alignItems: 'flex-start'
                }}
              >
                {/* Job Description details */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span className="artisan-category-tag" style={{ fontSize: '0.72rem' }}>{job.category}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Posted: {job.datePosted}</span>
                  </div>

                  <h3 style={{ fontSize: '1.25rem', fontFamily: 'Outfit', color: 'var(--text-primary)', marginBottom: '8px' }}>
                    {job.title}
                  </h3>
                  
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: '1.6' }}>
                    {job.description}
                  </p>

                  <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <span>📍 <strong>Location:</strong> {job.location}</span>
                    <span>⚡ <strong>Power Preference:</strong> {job.powerPref}</span>
                    <span>👤 <strong>Client:</strong> {job.clientName}</span>
                  </div>
                </div>

                {/* Pricing & CTA */}
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'flex-end', 
                  gap: '12px',
                  minWidth: '180px'
                }}>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Escrow Budget</span>
                    <strong style={{ fontSize: '1.5rem', color: 'var(--primary)', fontFamily: 'Outfit' }}>
                      ₦{job.budget.toLocaleString()}
                    </strong>
                  </div>

                  <button 
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '10px' }}
                    onClick={() => handleClaim(job)}
                  >
                    🛠️ Claim Job Offer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
