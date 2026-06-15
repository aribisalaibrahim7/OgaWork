import React, { useState, useEffect, useRef, useContext } from 'react';
import { AppContext } from '../context/AppContext';

export default function ChatWindow() {
  const { 
    role, artisans, bookings, chats, 
    activeChatId, navigate, sendMessage, 
    updateBookingStatus, payEscrow 
  } = useContext(AppContext);

  const [inputVal, setInputVal] = useState("");
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chats, activeChatId]);

  // Build Client Contacts list for Artisan role
  const tundeBookings = bookings.filter(b => b.artisanId === 1);
  const clientContacts = [];
  
  if (chats[1] && chats[1].length > 0) {
    clientContacts.push({
      id: 1,
      name: "Bayo Adesina",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bayo",
      subtext: "Lagos, Nigeria"
    });
  }

  tundeBookings.forEach(b => {
    if (b.clientName !== "Bayo Adesina" && chats[b.clientName] && chats[b.clientName].length > 0) {
      if (!clientContacts.some(c => c.name === b.clientName)) {
        clientContacts.push({
          id: b.clientName,
          name: b.clientName,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${b.clientName.replace(/\s+/g, '')}`,
          subtext: b.location
        });
      }
    }
  });

  // Find all artisans with active chat threads (for client view)
  const chatContactsIds = Object.keys(chats).map(Number);
  const activeContacts = role === 'client'
    ? artisans.filter(a => chatContactsIds.includes(a.id))
    : clientContacts;

  // Determine current active chat ID (default to first contact if none selected)
  const currentChatId = activeChatId || (activeContacts.length > 0 ? activeContacts[0].id : null);
  
  // The partner we are chatting with
  const chatPartner = role === 'client'
    ? artisans.find(a => a.id === currentChatId)
    : activeContacts.find(c => c.id === currentChatId);

  // Get messages for current thread
  const messages = currentChatId ? (chats[currentChatId] || []) : [];

  // Find the latest booking associated with this chat
  const latestBooking = role === 'client'
    ? bookings.find(b => b.artisanId === currentChatId)
    : (currentChatId === 1
        ? bookings.find(b => b.clientName === "Bayo Adesina" && b.artisanId === 1)
        : bookings.find(b => b.clientName === currentChatId && b.artisanId === 1));

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputVal.trim() || !currentChatId) return;

    sendMessage(currentChatId, inputVal, role);
    setInputVal("");
  };

  return (
    <div className="glass animate-fade-in" style={{ padding: '24px', margin: '0 24px', minHeight: '580px' }}>
      {activeContacts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px 24px' }}>
          <span style={{ fontSize: '3rem' }}>💬</span>
          <h2 style={{ fontFamily: 'Outfit', marginTop: '16px', marginBottom: '8px' }}>No Active Conversations</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '450px', margin: '0 auto 24px auto' }}>
            Book an artisan or view their profile to initiate a conversation and align on terms and pricing.
          </p>
          <button className="btn btn-primary" onClick={() => navigate('explore')}>
            Find an Artisan
          </button>
        </div>
      ) : (
        <div className="chat-page">
          {/* Chat Sidebar: Active Threads */}
          <div className="chat-sidebar">
            <h3 style={{ fontFamily: 'Outfit', fontSize: '1rem', paddingBottom: '12px', borderBottom: '1px solid var(--border-color)' }}>
              Conversations
            </h3>
            {activeContacts.map(contact => {
              const lastMsg = chats[contact.id]?.[chats[contact.id].length - 1];
              const isSelected = contact.id === currentChatId;

              return (
                <div 
                  key={contact.id}
                  className={`chat-contact-item ${isSelected ? 'active' : ''}`}
                  onClick={() => navigate('chat', contact.id)}
                >
                  <img src={contact.avatar} alt={contact.name} style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                  <div className="chat-contact-info">
                    <div className="chat-contact-name">{contact.name}</div>
                    <div className="chat-contact-last-msg">
                      {lastMsg ? lastMsg.text : "No messages yet"}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Chat Conversation Panel */}
          {chatPartner && (
            <div className="chat-conversation">
              {/* Header */}
              <div className="chat-header">
                <div className="chat-header-user">
                  <img src={chatPartner.avatar} alt={chatPartner.name} style={{ width: '44px', height: '44px', borderRadius: '50%' }} />
                  <div>
                    <h3 style={{ fontSize: '1rem' }}>{chatPartner.name}</h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span className="online-dot" style={{ position: 'relative', bottom: 0, right: 0, display: 'inline-block', width: '8px', height: '8px' }}></span>
                      {role === 'client' ? chatPartner.category : 'Client Partner'}
                    </span>
                  </div>
                </div>
                {role === 'client' ? (
                  <button 
                    className="btn btn-secondary" 
                    style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    onClick={() => navigate('profile', chatPartner.id)}
                  >
                    View Profile
                  </button>
                ) : (
                  <button 
                    className="btn btn-secondary" 
                    style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    onClick={() => navigate('dashboard')}
                  >
                    Go to Dashboard
                  </button>
                )}
              </div>

              {/* Dynamic Escrow Negotiator Action Banner */}
              {latestBooking && (
                <div className="chat-action-panel">
                  {role === 'client' ? (
                    /* Client Perspective */
                    <>
                      <div className="chat-action-text">
                        Booking Status: <span className="status-pill pending" style={{ background: 'transparent', border: 'none', padding: 0 }}>{latestBooking.status.replace(/_/g, ' ')}</span>
                        {latestBooking.status === 'pending' && <span> — Waiting for Oga to accept request. ₦{latestBooking.price.toLocaleString()} is currently secured in OgaHold.</span>}
                        {latestBooking.status === 'accepted' && <span> — Oga has accepted! ₦{latestBooking.price.toLocaleString()} has been released directly to their wallet.</span>}
                        {latestBooking.status === 'completed' && <span> — Job complete. Thank you!</span>}
                      </div>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        {(latestBooking.status === 'accepted' || latestBooking.status === 'completed') && (
                          <button 
                            className="btn btn-secondary" 
                            style={{ padding: '6px 12px', fontSize: '0.8rem', borderColor: 'var(--accent-gold)' }}
                            onClick={() => navigate('explore')}
                          >
                            ⭐ Write Review
                          </button>
                        )}
                      </div>
                    </>
                  ) : (
                    /* Artisan Perspective */
                    <>
                      <div className="chat-action-text">
                        Job Status: <strong>{latestBooking.status.replace(/_/g, ' ').toUpperCase()}</strong>
                        {latestBooking.status === 'pending' && <span> — Confirm if you are available. ₦{latestBooking.price.toLocaleString()} will enter your earnings instantly on acceptance.</span>}
                        {latestBooking.status === 'accepted' && <span> — Payout settled instantly! Complete the job and mark as done.</span>}
                        {latestBooking.status === 'completed' && <span> — Money released. Check your wallet!</span>}
                      </div>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        {latestBooking.status === 'pending' && (
                          <>
                            <button 
                              className="btn btn-primary" 
                              style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                              onClick={() => updateBookingStatus(latestBooking.id, 'accepted')}
                            >
                              Accept Job
                            </button>
                            <button 
                              className="btn btn-secondary" 
                              style={{ padding: '6px 12px', fontSize: '0.8rem', background: 'rgba(239, 68, 68, 0.15)', color: '#ef4444' }}
                              onClick={() => updateBookingStatus(latestBooking.id, 'declined')}
                            >
                              Decline
                            </button>
                          </>
                        )}
                        {latestBooking.status === 'accepted' && (
                          <button 
                            className="btn btn-primary" 
                            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                            onClick={() => {
                              updateBookingStatus(latestBooking.id, 'completed');
                              sendMessage(currentChatId, "Afa! I don finish the work neat-neat o. Check am and let me know if you need anything else! God bless!", 'artisan');
                            }}
                          >
                            🛠️ Mark Job Finished
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Chat Messages Body */}
              <div className="chat-body">
                {messages.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    Type a message below to start chat in popular Nigerian Pidgin/English.
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isSystem = msg.sender === 'system';
                    const isMe = msg.sender === role;
                    
                    let bubbleClass = "artisan";
                    if (isSystem) bubbleClass = "system";
                    else if (isMe) bubbleClass = "client"; // 'client' styling matches sender

                    return (
                      <div 
                        key={msg.id} 
                        className={`chat-bubble-container ${bubbleClass}`}
                      >
                        <div className="chat-bubble">
                          {msg.text}
                        </div>
                        <span className="chat-time">
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input Footer */}
              <form onSubmit={handleSend} className="chat-footer">
                <input 
                  type="text" 
                  placeholder={
                    role === 'client' 
                      ? "Send message (e.g. Ask for custom price, check arrival time)..." 
                      : "Send reply to customer (Use pidgin like 'No shaking, I dey come')..."
                  }
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  className="form-input"
                  style={{ flex: 1 }}
                />
                <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px' }}>
                  Send
                </button>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
