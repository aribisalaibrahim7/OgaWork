import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

export default function BookingModal({ artisan, onClose }) {
  const { createBooking, navigate, clientWallet, setClientWallet } = useContext(AppContext);
  const [date, setDate] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() + 1); // Default to tomorrow
    return today.toISOString().split('T')[0];
  });
  const [time, setTime] = useState("10:00");
  const [hours, setHours] = useState(3);
  const [powerPref, setPowerPref] = useState("I have backup Generator / Solar power");
  const [description, setDescription] = useState("");

  if (!artisan) return null;

  const totalCost = artisan.hourlyRate * hours;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) {
      alert("Please describe the job details so Oga can understand.");
      return;
    }

    if (clientWallet < totalCost) {
      if (window.confirm(`Chai! Your wallet balance (₦${clientWallet.toLocaleString()}) is not enough to cover this booking estimate (₦${totalCost.toLocaleString()}). \n\nWould you like to simulated-fund your wallet with ₦50,000 instantly to proceed?`)) {
        setClientWallet(prev => prev + 50000);
        alert("Wallet funded! Please click 'Confirm Booking' again to submit.");
      }
      return;
    }
    
    // Create the booking
    const res = createBooking(artisan.id, date, time, powerPref, description, hours);
    if (res && res.error === 'insufficient_funds') {
      alert("Chai! Wallet balance is insufficient.");
      return;
    }
    
    // Alert user and navigate to chat
    alert(`Booking submitted to Oga ${artisan.name}! Redirecting you to chat to align on details.`);
    navigate('chat', artisan.id);
    onClose();
  };

  return (
    <div className="modal-overlay animate-fade-in" onClick={onClose}>
      <div className="glass modal-content animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal" onClick={onClose}>&times;</button>
        
        <h2 style={{ fontFamily: 'Outfit', fontSize: '1.5rem', marginBottom: '8px' }}>
          Book Oga {artisan.name}
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Category: <strong style={{ color: 'var(--primary)' }}>{artisan.category}</strong> | Rate: <strong>₦{artisan.hourlyRate.toLocaleString()}/hr</strong>
        </p>

        <form onSubmit={handleSubmit}>
          {/* Date & Time Row */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Service Date</label>
              <input 
                type="date" 
                value={date} 
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setDate(e.target.value)}
                className="form-input" 
                required 
              />
            </div>
            <div className="form-group">
              <label className="form-label">Arrival Time</label>
              <input 
                type="time" 
                value={time} 
                onChange={(e) => setTime(e.target.value)}
                className="form-input" 
                required 
              />
            </div>
          </div>

          {/* Hours needed */}
          <div className="form-group">
            <label className="form-label">Estimated Hours (For cost baseline)</label>
            <select 
              value={hours} 
              onChange={(e) => setHours(parseInt(e.target.value))}
              className="form-select"
            >
              <option value={1}>1 Hour (Quick fix)</option>
              <option value={2}>2 Hours</option>
              <option value={3}>3 Hours (Standard job)</option>
              <option value={4}>4 Hours (Half Day)</option>
              <option value={6}>6 Hours</option>
              <option value={8}>8 Hours (Full Day)</option>
            </select>
          </div>

          {/* Nigerian context: Power Availability */}
          <div className="form-group">
            <label className="form-label">Power Status (For jobs requiring electricity)</label>
            <div className="power-preference-card">
              <label className="power-option">
                <input 
                  type="radio" 
                  name="power" 
                  value="I have backup Generator / Solar power"
                  checked={powerPref === "I have backup Generator / Solar power"}
                  onChange={(e) => setPowerPref(e.target.value)}
                />
                <span style={{ fontSize: '0.85rem' }}>🔌 I have active backup power (Solar/Gen)</span>
              </label>

              <label className="power-option">
                <input 
                  type="radio" 
                  name="power" 
                  value="Requires NEPA/Grid power (no backup)"
                  checked={powerPref === "Requires NEPA/Grid power (no backup)"}
                  onChange={(e) => setPowerPref(e.target.value)}
                />
                <span style={{ fontSize: '0.85rem' }}>⚡ Requires Grid (NEPA/PHCN) power active</span>
              </label>

              <label className="power-option">
                <input 
                  type="radio" 
                  name="power" 
                  value="Not Applicable (no power needed)"
                  checked={powerPref === "Not Applicable (no power needed)"}
                  onChange={(e) => setPowerPref(e.target.value)}
                />
                <span style={{ fontSize: '0.85rem' }}>🛠️ Not applicable (Hand tools only)</span>
              </label>
            </div>
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Describe what needs to be fixed</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Example: My AC is blowing hot air, or my water pump is making a heavy knocking sound when turned on..."
              className="form-textarea"
              rows="3"
              required
            />
          </div>

          {/* Calculation breakdown */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid var(--border-color)',
            borderRadius: '10px',
            padding: '16px',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Baseline Estimate ({hours} hrs x ₦{artisan.hourlyRate.toLocaleString()})</span>
              <span>₦{totalCost.toLocaleString()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Escrow Service Fee</span>
              <span style={{ color: 'var(--primary)' }}>₦0.00 (FREE)</span>
            </div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              borderTop: '1px solid var(--border-color)',
              paddingTop: '12px',
              fontWeight: 'bold', 
              fontSize: '1.05rem' 
            }}>
              <span>Total OgaHold Escrow Invoice</span>
              <span style={{ color: 'var(--primary)' }}>₦{totalCost.toLocaleString()}</span>
            </div>
          </div>

          {/* Action buttons */}
          <button 
            type="submit" 
            className="btn btn-primary"
            style={{ width: '100%', padding: '12px' }}
          >
            Confirm Booking & Start Chat
          </button>
        </form>
      </div>
    </div>
  );
}
