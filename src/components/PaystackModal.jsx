import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';

export default function PaystackModal() {
  const { paystackOpen, setPaystackOpen, paystackBooking, handlePaystackSuccess } = useContext(AppContext);
  const [method, setMethod] = useState("card"); // card, transfer, ussd
  const [step, setStep] = useState("input"); // input -> loading -> otp -> success
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [otp, setOtp] = useState("");
  const [selectedBank, setSelectedBank] = useState("gtbank");

  if (!paystackOpen || !paystackBooking) return null;

  const totalAmount = paystackBooking.price;

  // Handle pay click (Card)
  const handleCardPay = (e) => {
    e.preventDefault();
    if (cardNumber.length < 12 || cardExpiry.length < 4 || cardCvv.length < 3) {
      alert("Please fill in valid card details (Simulation mode).");
      return;
    }
    setStep("loading");
    setTimeout(() => {
      setStep("otp");
    }, 2000);
  };

  // Handle OTP submit
  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (otp.length < 4) {
      alert("Please enter a 4-digit OTP code.");
      return;
    }
    setStep("loading");
    setTimeout(() => {
      setStep("success");
    }, 2000);
  };

  // Handle Bank Transfer click
  const handleTransferSent = () => {
    setStep("loading");
    setTimeout(() => {
      setStep("success");
    }, 3000);
  };

  // Final Success close
  const handleFinalize = () => {
    handlePaystackSuccess();
    setStep("input");
  };

  return (
    <div className="modal-overlay" style={{ zIndex: 3000 }} onClick={() => setPaystackOpen(false)}>
      <div className="paystack-frame animate-slide-up" onClick={(e) => e.stopPropagation()}>
        
        {/* Paystack Header */}
        <div className="paystack-header">
          <div className="paystack-merchant">
            <span className="paystack-merchant-name">OgaWork Limited</span>
            <span className="paystack-merchant-email">bayo@oga.ng</span>
          </div>
          <div className="paystack-amount-badge">
            <span style={{ fontSize: '0.65rem', color: '#64748b', display: 'block' }}>PAYING</span>
            <span className="paystack-amount">₦{totalAmount.toLocaleString()}</span>
          </div>
        </div>

        {/* Loading Step */}
        {step === "loading" && (
          <div className="paystack-loading-screen" style={{ background: '#ffffff' }}>
            <div className="paystack-spinner"></div>
            <p style={{ fontWeight: 600, color: '#334155' }}>
              {method === "card" && "Authorizing Card Transaction..."}
              {method === "transfer" && "Verifying Bank Transfer Receipt..."}
              {method === "ussd" && "Waiting for USSD authorization code..."}
            </p>
            <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '6px' }}>Do not refresh this page</p>
          </div>
        )}

        {/* OTP Input Step */}
        {step === "otp" && (
          <div className="paystack-main" style={{ background: '#ffffff', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <div className="paystack-otp-container">
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#1e293b', marginBottom: '8px', textAlign: 'center' }}>Enter Verification OTP</h3>
              <p style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '20px', textAlign: 'center' }}>
                We sent a mock SMS OTP code to your phone for simulation. Enter any 4 numbers.
              </p>
              <form onSubmit={handleOtpSubmit} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <input 
                  type="text" 
                  maxLength="6"
                  placeholder="1234"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  className="paystack-otp-input"
                  required
                />
                <button type="submit" className="paystack-btn" style={{ width: '180px' }}>
                  Authorize Payment
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Success Step */}
        {step === "success" && (
          <div className="paystack-loading-screen" style={{ background: '#ffffff', padding: '32px' }}>
            <div className="paystack-success-icon">✓</div>
            <h3 style={{ color: '#0f172a', fontWeight: 800, fontSize: '1.2rem', marginBottom: '8px' }}>Payment Successful!</h3>
            <p style={{ color: '#64748b', fontSize: '0.8rem', marginBottom: '24px' }}>
              ₦{totalAmount.toLocaleString()} has been safely locked in OgaHold escrow. Oga has been notified.
            </p>
            <button className="paystack-btn" onClick={handleFinalize} style={{ width: '150px' }}>
              Close Checkout
            </button>
          </div>
        )}

        {/* Normal Inputs Step */}
        {step === "input" && (
          <div className="paystack-body">
            {/* Paystack Sidebar Options */}
            <div className="paystack-sidebar">
              <button 
                className={`paystack-sidebar-btn ${method === "card" ? "active" : ""}`}
                onClick={() => setMethod("card")}
              >
                💳 Card
              </button>
              <button 
                className={`paystack-sidebar-btn ${method === "transfer" ? "active" : ""}`}
                onClick={() => setMethod("transfer")}
              >
                🏦 Transfer
              </button>
              <button 
                className={`paystack-sidebar-btn ${method === "ussd" ? "active" : ""}`}
                onClick={() => setMethod("ussd")}
              >
                📱 USSD Code
              </button>
            </div>

            {/* Paystack Form Area */}
            <div className="paystack-main">
              {method === "card" && (
                <form onSubmit={handleCardPay}>
                  <div className="paystack-section-title">Enter your card details</div>
                  
                  <div className="paystack-card-group">
                    <input 
                      type="text" 
                      placeholder="0000 0000 0000 0000"
                      maxLength="19"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                      className="paystack-card-input"
                      required
                    />
                    <div className="paystack-card-grid">
                      <input 
                        type="text" 
                        placeholder="MM / YY" 
                        maxLength="5"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value.replace(/\D/g, '').replace(/(\d{2})/, '$1/').trim())}
                        className="paystack-card-sub-input"
                        required
                      />
                      <input 
                        type="password" 
                        placeholder="CVV" 
                        maxLength="3"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                        className="paystack-card-sub-input"
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="paystack-btn">
                    Pay ₦{totalAmount.toLocaleString()}
                  </button>
                </form>
              )}

              {method === "transfer" && (
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                  <div>
                    <div className="paystack-section-title">Transfer to Providus Bank</div>
                    <p style={{ fontSize: '0.72rem', color: '#64748b', marginBottom: '12px' }}>
                      Transfer the exact amount to this dummy account to simulate bank checkout:
                    </p>
                    <div className="paystack-bank-details">
                      <div className="paystack-bank-row">
                        <span className="label">Bank Name</span>
                        <span className="val">Providus Bank</span>
                      </div>
                      <div className="paystack-bank-row">
                        <span className="label">Account Number</span>
                        <span className="val" style={{ fontSize: '1rem', color: '#009A6E' }}>9920104882</span>
                      </div>
                      <div className="paystack-bank-row">
                        <span className="label">Beneficiary</span>
                        <span className="val">OgaWork Escrow Ltd</span>
                      </div>
                      <div className="paystack-bank-row">
                        <span className="label">Amount</span>
                        <span className="val">₦{totalAmount.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <button className="paystack-btn" onClick={handleTransferSent}>
                    I've sent the money
                  </button>
                </div>
              )}

              {method === "ussd" && (
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                  <div>
                    <div className="paystack-section-title">Select Bank to Dial Code</div>
                    
                    <select 
                      className="form-select"
                      style={{ background: '#ffffff', color: '#1e293b', border: '1px solid #cbd5e1', marginBottom: '16px', fontSize: '0.85rem' }}
                      value={selectedBank}
                      onChange={(e) => setSelectedBank(e.target.value)}
                    >
                      <option value="gtbank">GTBank (*737#)</option>
                      <option value="access">Access Bank (*901#)</option>
                      <option value="zenith">Zenith Bank (*966#)</option>
                      <option value="uba">UBA (*919#)</option>
                    </select>

                    <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', padding: '12px', borderRadius: '6px', textAlign: 'center', marginBottom: '16px' }}>
                      <p style={{ fontSize: '0.72rem', color: '#64748b', marginBottom: '4px' }}>Dial this code on your mobile phone:</p>
                      <strong style={{ fontSize: '1.1rem', color: '#0f172a', fontFamily: 'monospace' }}>
                        {selectedBank === "gtbank" && `*737*1*2*${totalAmount}#`}
                        {selectedBank === "access" && `*901*2*1*${totalAmount}#`}
                        {selectedBank === "zenith" && `*966*3*${totalAmount}#`}
                        {selectedBank === "uba" && `*919*4*${totalAmount}#`}
                      </strong>
                    </div>
                  </div>

                  <button className="paystack-btn" onClick={handleTransferSent}>
                    Confirm Transaction dial
                  </button>
                </div>
              )}

              {/* Paystack Footer */}
              <div>
                <div className="paystack-secured-by">
                  🔒 Secured by <strong>paystack</strong>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
