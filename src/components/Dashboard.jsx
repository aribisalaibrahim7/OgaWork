import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

export default function Dashboard() {
  const { 
    role, bookings, clientWallet, artisanWallet, 
    updateBookingStatus, payEscrow, addReview, 
    withdrawArtisanEarnings, navigate, artisans
  } = useContext(AppContext);

  // Review state
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewArtisanId, setReviewArtisanId] = useState(null);
  const [reviewArtisanName, setReviewArtisanName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);

  // Withdrawal state
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawBank, setWithdrawBank] = useState("gtbank");
  const [withdrawAcc, setWithdrawAcc] = useState("");
  const [withdrawLoading, setWithdrawLoading] = useState(false);

  const availableTags = ["Punctual", "Highly Skilled", "Clean Work", "Honest Pricing", "No-Haggling", "Polite"];

  // Toggle tag selection
  const handleTagToggle = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  // Submit review
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      alert("Please write a short comment about your experience.");
      return;
    }
    addReview(reviewArtisanId, "Bayo Adesina", rating, comment, selectedTags);
    alert(`Review submitted for Oga ${reviewArtisanName}! Thank you for your feedback.`);
    
    // Reset review form
    setReviewModalOpen(false);
    setReviewArtisanId(null);
    setComment("");
    setRating(5);
    setSelectedTags([]);
  };

  // Trigger review modal
  const openReviewModal = (artisanId, name) => {
    setReviewArtisanId(artisanId);
    setReviewArtisanName(name);
    setReviewModalOpen(true);
  };

  // Handle Withdrawal submit
  const handleWithdrawal = (e) => {
    e.preventDefault();
    const amountNum = parseFloat(withdrawAmount);
    if (isNaN(amountNum) || amountNum <= 0) {
      alert("Please enter a valid withdrawal amount.");
      return;
    }
    if (amountNum > artisanWallet) {
      alert("Insufficient wallet balance for this withdrawal.");
      return;
    }
    if (withdrawAcc.length < 10) {
      alert("Please enter a valid 10-digit NUBAN account number.");
      return;
    }

    setWithdrawLoading(true);
    setTimeout(() => {
      withdrawArtisanEarnings(amountNum, withdrawBank, withdrawAcc);
      setWithdrawLoading(false);
      setWithdrawModalOpen(false);
      setWithdrawAmount("");
      setWithdrawAcc("");
      alert(`Withdrawal of ₦${amountNum.toLocaleString()} processed successfully to Bank account ${withdrawAcc}!`);
    }, 2000);
  };

  // Filter client bookings vs artisan jobs (Artisan ID 1 is Tunde Balogun, default logged-in artisan)
  const clientBookings = bookings; // Client sees all bookings he created
  const artisanJobs = bookings.filter(b => b.artisanId === 1); // Tunde sees jobs assigned to him

  return (
    <div className="animate-fade-in" style={{ padding: '0 24px' }}>
      
      {role === 'client' ? (
        /* Client Dashboard View */
        <div className="dashboard-grid">
          {/* Main Bookings List */}
          <div>
            <h2 style={{ fontFamily: 'Outfit', fontSize: '1.6rem', marginBottom: '24px' }}>
              Your Service Bookings
            </h2>
            
            {clientBookings.length === 0 ? (
              <div className="glass" style={{ padding: '40px', textAlign: 'center' }}>
                <span style={{ fontSize: '2.5rem' }}>📋</span>
                <h3 style={{ marginTop: '12px', marginBottom: '8px' }}>No active bookings yet</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
                  Explore verified Ogas, pick the right category, and submit a booking request.
                </p>
                <button className="btn btn-primary" onClick={() => navigate('explore')}>
                  Explore Artisans
                </button>
              </div>
            ) : (
              clientBookings.map((b) => (
                <div key={b.id} className="booking-item-card">
                  <div className="booking-item-info">
                    <span className="booking-item-title">Oga {b.artisanName}</span>
                    <span className="booking-item-date">📅 {b.serviceDate} at {b.serviceTime} | ⚡ {b.powerPref}</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      Details: "{b.description}"
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                      <span className="booking-item-price">₦{b.price.toLocaleString()}</span>
                      {b.paymentStatus === 'escrow_hold' && (
                        <span style={{ fontSize: '0.72rem', background: 'rgba(245,158,11,0.12)', color: 'var(--accent-gold)', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(245,158,11,0.2)' }}>⏳ In Escrow</span>
                      )}
                      {b.paymentStatus === 'released' && (
                        <span style={{ fontSize: '0.72rem', background: 'rgba(34,197,94,0.12)', color: 'var(--primary)', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(34,197,94,0.2)' }}>✅ Paid to Oga</span>
                      )}
                      {b.paymentStatus === 'refunded' && (
                        <span style={{ fontSize: '0.72rem', background: 'rgba(239,68,68,0.12)', color: '#ef4444', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(239,68,68,0.2)' }}>↩ Refunded</span>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                    <span className={`status-pill ${b.status}`}>{b.status.replace(/_/g, ' ')}</span>

                    {/* Payment settled automatically — no manual pay button needed */}
                    {b.status === 'accepted' && (
                      <span style={{ fontSize: '0.75rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        💸 ₦{b.price.toLocaleString()} sent to Oga
                      </span>
                    )}

                    {(b.status === 'accepted' || b.status === 'completed') && (
                      <button
                        className="btn btn-secondary"
                        style={{ padding: '6px 12px', fontSize: '0.78rem', borderColor: 'var(--accent-gold)' }}
                        onClick={() => openReviewModal(b.artisanId, b.artisanName)}
                      >
                        ⭐ Review Oga
                      </button>
                    )}

                    <button
                      className="btn btn-secondary"
                      style={{ padding: '4px 8px', fontSize: '0.7rem' }}
                      onClick={() => navigate('chat', b.artisanId)}
                    >
                      💬 Chat
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Escrow Information Sidebar */}
          <div>
            <div className="glass" style={{ padding: '24px', border: '1px solid var(--border-color)', marginBottom: '24px' }}>
              <h3 style={{ fontFamily: 'Outfit', fontSize: '1.1rem', color: 'var(--accent-gold)', marginBottom: '12px' }}>
                ⚡ Instant Payment Guarantee
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px', lineHeight: '1.6' }}>
                When you book an artisan, your payment is <strong>deducted immediately</strong> from your wallet.
                The moment the artisan accepts your job, the money is <strong>released directly to their earnings</strong>.
              </p>
              <ul style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: '16px', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                <li>✅ Booking submitted → Wallet deducted</li>
                <li>✅ Artisan accepts → Artisan gets paid</li>
                <li>↩ Artisan declines → Full refund to your wallet</li>
              </ul>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                All transactions are tracked in real-time and visible in both wallet balances.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Artisan Dashboard View (representing Tunde Balogun) */
        <div className="dashboard-grid">
          {/* Main Jobs List */}
          <div>
            <h2 style={{ fontFamily: 'Outfit', fontSize: '1.6rem', marginBottom: '24px' }}>
              Incoming & Active Jobs
            </h2>
            
            {artisanJobs.length === 0 ? (
              <div className="glass" style={{ padding: '40px', textAlign: 'center' }}>
                <span style={{ fontSize: '2.5rem' }}>🔧</span>
                <h3 style={{ marginTop: '12px', marginBottom: '8px' }}>No active jobs assigned</h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Active job offers submitted by clients will appear here. Switch to Client mode to book your own services!
                </p>
              </div>
            ) : (
              artisanJobs.map((b) => (
                <div key={b.id} className="booking-item-card">
                  <div className="booking-item-info">
                    <span className="booking-item-title">Client: {b.clientName}</span>
                    <span className="booking-item-date">📅 {b.serviceDate} at {b.serviceTime} | ⚡ {b.powerPref}</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      Description: "{b.description}"
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                      <span className="booking-item-price">Payout: ₦{b.price.toLocaleString()}</span>
                      {b.paymentStatus === 'released' && (
                        <span style={{ fontSize: '0.72rem', background: 'rgba(34,197,94,0.12)', color: 'var(--primary)', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(34,197,94,0.2)' }}>💰 In Your Wallet</span>
                      )}
                      {b.paymentStatus === 'escrow_hold' && (
                        <span style={{ fontSize: '0.72rem', background: 'rgba(245,158,11,0.12)', color: 'var(--accent-gold)', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(245,158,11,0.2)' }}>⏳ Pending Acceptance</span>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                    <span className={`status-pill ${b.status}`}>{b.status.replace(/_/g, ' ')}</span>

                    {b.status === 'pending' && (
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          className="btn btn-primary"
                          style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                          onClick={() => updateBookingStatus(b.id, 'accepted')}
                        >
                          ✅ Accept & Get Paid
                        </button>
                        <button
                          className="btn btn-secondary"
                          style={{ padding: '6px 12px', fontSize: '0.78rem', background: 'rgba(239, 68, 68, 0.15)', color: '#ef4444' }}
                          onClick={() => updateBookingStatus(b.id, 'declined')}
                        >
                          Decline
                        </button>
                      </div>
                    )}

                    {b.status === 'accepted' && (
                      <button
                        className="btn btn-primary"
                        style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                        onClick={() => updateBookingStatus(b.id, 'completed')}
                      >
                        🛠️ Mark Job Done
                      </button>
                    )}

                    <button
                      className="btn btn-secondary"
                      style={{ padding: '4px 8px', fontSize: '0.7rem' }}
                      onClick={() => navigate('chat', b.artisanId)}
                    >
                      💬 Open Chat
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Earnings Wallet & VeriWork Verification Sidebar */}
          <div>
            {/* Wallet details */}
            <div className="glass" style={{ padding: '24px', border: '1px solid var(--border-color)', marginBottom: '24px' }}>
              <h3 style={{ fontFamily: 'Outfit', fontSize: '1.2rem', marginBottom: '8px' }}>
                Oga Wallet Account
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                Funds are credited to your wallet <strong>instantly</strong> when you accept a client booking or claim a job from the board.
              </p>
              
              <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '10px', marginBottom: '16px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Withdrawable Earnings</span>
                <strong style={{ fontSize: '1.8rem', color: 'var(--primary)', fontFamily: 'Outfit' }}>₦{artisanWallet.toLocaleString()}</strong>
              </div>

              <button 
                className="btn btn-primary" 
                style={{ width: '100%', padding: '10px' }}
                onClick={() => setWithdrawModalOpen(true)}
                disabled={artisanWallet <= 0}
              >
                🏦 Withdraw to Bank account
              </button>
            </div>

            {/* VeriWork Verification Info */}
            <div className="glass" style={{ padding: '24px', border: '1px solid var(--border-color)' }}>
              <h3 style={{ fontFamily: 'Outfit', fontSize: '1.1rem', marginBottom: '12px' }}>
                🛡️ VeriWork™ Profile Verification
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                  <span>🆔 National Identity (NIN/BVN)</span>
                  <span style={{ color: '#2ecc71', fontWeight: 'bold' }}>✓ Verified</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                  <span>🛠️ Electrical Skill Audit Test</span>
                  <span style={{ color: '#2ecc71', fontWeight: 'bold' }}>✓ Grade A Pass</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                  <span>🤝 Local Guarantor Audit</span>
                  <span style={{ color: '#2ecc71', fontWeight: 'bold' }}>✓ Verified</span>
                </div>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '16px' }}>
                Your verified status is highlighted on your profile. This gives clients the trust to hire you over unverified providers.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Review Modal Pop-up */}
      {reviewModalOpen && (
        <div className="modal-overlay" onClick={() => setReviewModalOpen(false)}>
          <div className="glass modal-content animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setReviewModalOpen(false)}>&times;</button>
            
            <h2 style={{ fontFamily: 'Outfit', fontSize: '1.4rem', marginBottom: '6px' }}>Review Oga {reviewArtisanName}</h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Your rating helps build trust on the platform. Tell others about Oga's performance.
            </p>

            <form onSubmit={handleReviewSubmit}>
              {/* Star Rating Select */}
              <div className="form-group">
                <label className="form-label">Overall Rating</label>
                <div className="star-selector">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button 
                      key={star}
                      type="button"
                      className={`star-btn ${star <= rating ? 'selected' : ''}`}
                      onClick={() => setRating(star)}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              {/* Review Tags selector */}
              <div className="form-group">
                <label className="form-label">Select matching descriptors:</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {availableTags.map((tag, idx) => {
                    const isSelected = selectedTags.includes(tag);
                    return (
                      <span 
                        key={idx}
                        className="tag-item"
                        style={{ 
                          cursor: 'pointer',
                          background: isSelected ? 'rgba(34, 197, 94, 0.12)' : 'rgba(255,255,255,0.04)',
                          borderColor: isSelected ? 'var(--primary)' : 'var(--border-color)',
                          color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)'
                        }}
                        onClick={() => handleTagToggle(tag)}
                      >
                        {tag}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Text Comment */}
              <div className="form-group">
                <label className="form-label">Review Comment</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Example: Oga Tunde was extremely fast. He arrived in Ikeja within 20 mins of booking, resolved our main DB box burnt fuse issue, and explained the safety precautions. Honest pricing..."
                  className="form-textarea"
                  rows="3"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Withdrawal Modal Pop-up */}
      {withdrawModalOpen && (
        <div className="modal-overlay" onClick={() => setWithdrawModalOpen(false)}>
          <div className="glass modal-content animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setWithdrawModalOpen(false)}>&times;</button>
            
            <h2 style={{ fontFamily: 'Outfit', fontSize: '1.4rem', marginBottom: '6px' }}>Withdraw to Local Bank</h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Withdraw funds from your Oga Wallet directly to any Nigerian Bank account (Simulated checkout).
            </p>

            {withdrawLoading ? (
              <div style={{ textAlign: 'center', padding: '32px' }}>
                <div className="paystack-spinner" style={{ margin: '0 auto 16px auto' }}></div>
                <p>Connecting to bank network...</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Confirming account name via NUBAN lookup</p>
              </div>
            ) : (
              <form onSubmit={handleWithdrawal}>
                <div className="form-group">
                  <label className="form-label">Select Local Bank</label>
                  <select 
                    value={withdrawBank}
                    onChange={(e) => setWithdrawBank(e.target.value)}
                    className="form-select"
                  >
                    <option value="gtbank">Guaranty Trust Bank (GTB)</option>
                    <option value="zenith">Zenith Bank</option>
                    <option value="kuda">Kuda Bank</option>
                    <option value="moniepoint">Moniepoint Bank</option>
                    <option value="access">Access Bank</option>
                    <option value="opay">OPay</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Account Number (10 digits)</label>
                  <input 
                    type="text" 
                    maxLength="10"
                    placeholder="0123456789"
                    value={withdrawAcc}
                    onChange={(e) => setWithdrawAcc(e.target.value.replace(/\D/g, ''))}
                    className="form-input" 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Amount to Withdraw (₦)</label>
                  <input 
                    type="number"
                    min="100"
                    max={artisanWallet}
                    placeholder={`Max: ₦${artisanWallet.toLocaleString()}`}
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    className="form-input" 
                    required 
                  />
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', padding: '12px', borderRadius: '8px', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
                  💡 Withdrawals are processed instantly. Funds typically arrive in your bank account within 2 minutes of approval.
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Approve Withdrawal
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
