import React, { createContext, useState, useEffect } from 'react';
import { mockArtisans, mockJobs } from '../data/mockData';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Dual-role switcher: 'client' or 'artisan'
  const [role, setRole] = useState(() => {
    return localStorage.getItem('ogawork_role') || 'client';
  });

  // Client info
  const [clientWallet, setClientWallet] = useState(() => {
    const saved = localStorage.getItem('ogawork_client_wallet');
    return saved ? parseFloat(saved) : 55000; // Starting with ₦55,000
  });

  // Artisan ID 1 (Tunde Balogun) is the default logged-in artisan when role is 'artisan'
  const [artisanWallet, setArtisanWallet] = useState(() => {
    const saved = localStorage.getItem('ogawork_artisan_wallet');
    return saved ? parseFloat(saved) : 12000; // Starting with ₦12,000
  });

  // Escrow balance holds money temporarily
  const [escrowBalance, setEscrowBalance] = useState(() => {
    const saved = localStorage.getItem('ogawork_escrow_balance');
    return saved ? parseFloat(saved) : 0;
  });

  // View state: 'explore', 'profile', 'chat', 'dashboard'
  const [view, setView] = useState('explore');
  const [selectedArtisanId, setSelectedArtisanId] = useState(null);
  const [activeChatId, setActiveChatId] = useState(null); // Artisan ID for chat

  // Database of artisans
  const [artisans, setArtisans] = useState(() => {
    const saved = localStorage.getItem('ogawork_artisans');
    return saved ? JSON.parse(saved) : mockArtisans;
  });

  // Database of bookings
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('ogawork_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  // Database of chats
  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem('ogawork_chats');
    return saved ? JSON.parse(saved) : {};
  });

  // Database of available client job offers
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem('ogawork_jobs');
    return saved ? JSON.parse(saved) : mockJobs;
  });

  // Paystack checkout modal state
  const [paystackOpen, setPaystackOpen] = useState(false);
  const [paystackBooking, setPaystackBooking] = useState(null);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('ogawork_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('ogawork_client_wallet', clientWallet);
  }, [clientWallet]);

  useEffect(() => {
    localStorage.setItem('ogawork_artisan_wallet', artisanWallet);
  }, [artisanWallet]);

  useEffect(() => {
    localStorage.setItem('ogawork_escrow_balance', escrowBalance);
  }, [escrowBalance]);

  useEffect(() => {
    localStorage.setItem('ogawork_artisans', JSON.stringify(artisans));
  }, [artisans]);

  useEffect(() => {
    localStorage.setItem('ogawork_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('ogawork_chats', JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    localStorage.setItem('ogawork_jobs', JSON.stringify(jobs));
  }, [jobs]);

  // Navigate utility
  const navigate = (newView, artisanId = null) => {
    setView(newView);
    if (artisanId) {
      if (newView === 'profile') setSelectedArtisanId(artisanId);
      if (newView === 'chat') setActiveChatId(artisanId);
    }
  };

  // Send system notification in chat — must be declared before createBooking
  const sendSystemMessage = (artisanId, text) => {
    setChats(prev => {
      const thread = prev[artisanId] || [];
      const updatedThread = [
        ...thread,
        {
          id: Date.now() + Math.random(),
          sender: 'system',
          text,
          timestamp: new Date().toISOString()
        }
      ];
      return { ...prev, [artisanId]: updatedThread };
    });
  };

  // Add booking — deducts client wallet immediately into escrow
  const createBooking = (artisanId, date, time, powerPref, description, hours = 3) => {
    const artisan = artisans.find(a => a.id === artisanId);
    if (!artisan) return null;

    const price = artisan.hourlyRate * hours;

    // Safety check for wallet balance
    if (clientWallet < price) {
      return { error: 'insufficient_funds' };
    }

    // Deduct from client wallet immediately and hold in escrow
    setClientWallet(prev => prev - price);
    setEscrowBalance(prev => prev + price);

    const newBooking = {
      id: Date.now(),
      artisanId,
      artisanName: artisan.name,
      clientName: "Bayo Adesina",
      serviceDate: date,
      serviceTime: time,
      powerPref,
      description,
      hours,
      price,
      status: 'pending',
      paymentStatus: 'escrow_hold' // already in escrow
    };

    const updated = [newBooking, ...bookings];
    setBookings(updated);

    // Auto-create chat thread and send introductory system message
    sendSystemMessage(artisanId, `SYSTEM: Booking created for ${artisan.name} on ${date} at ${time}. ₦${price.toLocaleString()} has been deducted from your wallet and is secured in OgaHold Escrow. Awaiting Oga acceptance.`);

    return newBooking;
  };

  // Update booking status
  // When artisan ACCEPTS: escrow releases immediately to artisan wallet
  // When artisan DECLINES: escrow refunds back to client wallet
  const updateBookingStatus = (bookingId, newStatus) => {
    const updated = bookings.map(b => {
      if (b.id === bookingId) {

        if (newStatus === 'accepted' && b.paymentStatus === 'escrow_hold') {
          // Release escrow to artisan immediately on acceptance
          setEscrowBalance(prev => Math.max(0, prev - b.price));
          setArtisanWallet(prev => prev + b.price);
          sendSystemMessage(b.artisanId, `✅ Oga ${b.artisanName} has ACCEPTED the job. ₦${b.price.toLocaleString()} has been released from OgaHold Escrow directly to Oga's earnings wallet. Job is now ACTIVE.`);
          return { ...b, status: 'accepted', paymentStatus: 'released' };
        }

        if (newStatus === 'declined') {
          // Refund escrow back to client
          if (b.paymentStatus === 'escrow_hold') {
            setEscrowBalance(prev => Math.max(0, prev - b.price));
            setClientWallet(prev => prev + b.price);
          }
          sendSystemMessage(b.artisanId, `❌ Oga ${b.artisanName} has DECLINED this booking. ₦${b.price.toLocaleString()} has been refunded to your wallet.`);
          return { ...b, status: 'declined', paymentStatus: 'refunded' };
        }

        if (newStatus === 'completed') {
          sendSystemMessage(b.artisanId, `🎉 Job marked as COMPLETED. Thank you for using OgaWork!`);
          return { ...b, status: 'completed' };
        }

        return { ...b, status: newStatus };
      }
      return b;
    });
    setBookings(updated);
  };

  // Escrow Pay handler
  const payEscrow = (booking) => {
    setPaystackBooking(booking);
    setPaystackOpen(true);
  };

  const handlePaystackSuccess = () => {
    if (!paystackBooking) return;
    
    // Deduct from client
    setClientWallet(prev => prev - paystackBooking.price);
    // Add to escrow
    setEscrowBalance(prev => prev + paystackBooking.price);

    // Update booking
    const updated = bookings.map(b => {
      if (b.id === paystackBooking.id) {
        sendSystemMessage(b.artisanId, `SYSTEM: Payment of ₦${b.price.toLocaleString()} received via Paystack and is now secured in OgaHold Escrow. Oga ${b.artisanName} is now authorized to complete this job.`);
        return { ...b, status: 'escrow_paid', paymentStatus: 'escrow_hold' };
      }
      return b;
    });

    setBookings(updated);
    setPaystackOpen(false);
    setPaystackBooking(null);
  };

  // Send user message
  const sendMessage = (artisanId, text, sender = 'client') => {
    const newMessage = {
      id: Date.now(),
      sender,
      text,
      timestamp: new Date().toISOString()
    };

    setChats(prev => {
      const thread = prev[artisanId] || [];
      return { ...prev, [artisanId]: [...thread, newMessage] };
    });

    // If client is sending the message, trigger artisan auto-reply
    if (sender === 'client') {
      triggerArtisanReply(artisanId, text);
    }
  };

  // Smart Chatbot responses in pidgin
  const triggerArtisanReply = (artisanId, clientMsg) => {
    const artisan = artisans.find(a => a.id === artisanId);
    if (!artisan) return;

    const lowerMsg = clientMsg.toLowerCase();
    let reply = "";

    // Find the latest booking with this artisan to context-adjust
    const latestBooking = bookings.find(b => b.artisanId === artisanId);

    // 1. Check booking status context
    if (latestBooking) {
      if (latestBooking.status === 'pending') {
        if (lowerMsg.includes('price') || lowerMsg.includes('cost') || lowerMsg.includes('charging') || lowerMsg.includes('much')) {
          reply = `My price na ₦${artisan.hourlyRate.toLocaleString()} per hour as e dey my profile. But tell me wetin dey happen make I fit check how many hours e go take.`;
        } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('oga')) {
          reply = `Abeg how you dey? I see your booking request for ${latestBooking.serviceDate}. No shaking, make I accept am now now.`;
        } else {
          reply = `No worry, I see the request. Let me accept it. Please pay the money into OgaHold escrow make I fit buy materials block.`;
        }
      } else if (latestBooking.status === 'accepted') {
        if (lowerMsg.includes('pay') || lowerMsg.includes('escrow') || lowerMsg.includes('money')) {
          reply = `Yes o! Just click that 'Pay into Escrow' button on the screen. Paystack go process am. Once e show escrow, I dey start my gen/solar, prepare my tools land your side.`;
        } else {
          reply = `I dey wait for the OgaHold escrow payment. Once you pay, I fit dey come straight up!`;
        }
      } else if (latestBooking.status === 'escrow_paid') {
        if (lowerMsg.includes('where') || lowerMsg.includes('coming') || lowerMsg.includes('traffic') || lowerMsg.includes('time')) {
          reply = `I dey on my way! Third Mainland Bridge get small go-slow but I go soon reach. No shaking, your work go neat!`;
        } else {
          reply = `Payment confirmed in OgaHold! I dey check everything now. I go reach your side sharp-sharp!`;
        }
      } else if (latestBooking.status === 'completed') {
        reply = `Thanks for the patronage! Abeg click the 'Release Escrow' button make the money enter my wallet. And don't forget to drop a nice rating for your boy!`;
      } else {
        reply = `Hello! How I fit help you today? I dey available to run any ${artisan.category} work for you.`;
      }
    } else {
      // No booking yet
      if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('oga') || lowerMsg.includes('how far')) {
        reply = `How far! Clean ${artisan.category} work here. Tell me wetin you want do, or just click 'Book Now' make we schedule am!`;
      } else if (lowerMsg.includes('price') || lowerMsg.includes('cost') || lowerMsg.includes('much')) {
        reply = `My rate na ₦${artisan.hourlyRate.toLocaleString()} per hour. Click 'Book Now' and fill details make OgaWork compute estimate.`;
      } else {
        reply = `I dey active. Tell me wetin want fix, or click 'Book Now' make we start!`;
      }
    }

    // Set delay for natural typing feel
    setTimeout(() => {
      setChats(prev => {
        const thread = prev[artisanId] || [];
        const botMessage = {
          id: Date.now() + 1,
          sender: 'artisan',
          text: reply,
          timestamp: new Date().toISOString()
        };
        return { ...prev, [artisanId]: [...thread, botMessage] };
      });
    }, 1500);
  };

  // Add review
  const addReview = (artisanId, userName, rating, comment, tags) => {
    const updatedArtisans = artisans.map(artisan => {
      if (artisan.id === artisanId) {
        const newReview = {
          id: Date.now(),
          userName,
          rating,
          date: new Date().toISOString().split('T')[0],
          comment,
          tags
        };
        const updatedReviews = [newReview, ...artisan.reviews];
        // Calculate new rating
        const avgRating = (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1);
        
        return {
          ...artisan,
          rating: parseFloat(avgRating),
          reviewsCount: updatedReviews.length,
          reviews: updatedReviews
        };
      }
      return artisan;
    });

    setArtisans(updatedArtisans);
  };

  // Artisan updates profile bio/skills
  const updateArtisanProfile = (artisanId, bio, skillsList) => {
    const updated = artisans.map(artisan => {
      if (artisan.id === artisanId) {
        return { ...artisan, bio, skills: skillsList };
      }
      return artisan;
    });
    setArtisans(updated);
  };

  // Simulate Artisan Wallet Withdrawal
  const withdrawArtisanEarnings = (amount, bankName, accountNumber) => {
    if (amount > artisanWallet) return false;
    setArtisanWallet(prev => prev - amount);
    return true;
  };

  // Artisan claims an available job offer
  // Client wallet is deducted immediately; artisan wallet is credited immediately
  const claimJob = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    if (!job) return;

    // Mark job as claimed
    setJobs(prevJobs => prevJobs.map(j => j.id === jobId ? { ...j, status: 'claimed' } : j));

    // Deduct from client wallet and credit artisan wallet instantly
    setClientWallet(prev => prev - job.budget);
    setArtisanWallet(prev => prev + job.budget);

    // Create a completed booking contract (payment already settled)
    const newBooking = {
      id: Date.now(),
      artisanId: 1,
      artisanName: "Tunde Balogun",
      clientName: job.clientName,
      serviceDate: new Date().toISOString().split('T')[0],
      serviceTime: "12:00",
      powerPref: job.powerPref,
      description: `${job.title} - ${job.description}`,
      hours: 4,
      price: job.budget,
      status: 'accepted',
      paymentStatus: 'released' // payment settled instantly
    };

    setBookings(prevBookings => [newBooking, ...prevBookings]);

    // System message confirming instant payment
    sendSystemMessage(1, `✅ SYSTEM: Oga Tunde has CLAIMED "${job.title}". ₦${job.budget.toLocaleString()} has been deducted from ${job.clientName}'s wallet and credited directly to Oga Tunde's earnings. Job is now ACTIVE — work can begin immediately.`);

    // Artisan sends opening message
    setChats(prevChats => {
      const thread = prevChats[1] || [];
      return {
        ...prevChats,
        [1]: [
          ...thread,
          {
            id: Date.now(),
            sender: 'artisan',
            text: `Afa ${job.clientName}! I don see your job post for "${job.title}" and I don claim am. Payment don enter my account. I dey prepare my tools right now — I go reach your side very soon. No shaking!`,
            timestamp: new Date().toISOString()
          }
        ]
      };
    });

    return newBooking;
  };

  return (
    <AppContext.Provider value={{
      role, setRole,
      clientWallet, setClientWallet,
      artisanWallet, setArtisanWallet,
      escrowBalance, setEscrowBalance,
      view, setView, navigate,
      selectedArtisanId, setSelectedArtisanId,
      activeChatId, setActiveChatId,
      artisans, bookings, chats, jobs,
      createBooking, updateBookingStatus, payEscrow,
      paystackOpen, setPaystackOpen, paystackBooking, handlePaystackSuccess,
      sendMessage, addReview, updateArtisanProfile, withdrawArtisanEarnings, claimJob
    }}>
      {children}
    </AppContext.Provider>
  );
};
