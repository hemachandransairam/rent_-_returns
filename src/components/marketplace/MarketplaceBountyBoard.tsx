import React, { useState } from 'react';
import { HelpCircle, Send, CheckCircle2, Plus, MessageSquare, Clock, MapPin } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const MarketplaceBountyBoard: React.FC = () => {
  const [requestText, setRequestText] = useState('');
  const [budget, setBudget] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [bounties, setBounties] = useState([
    {
      id: 'bounty-1',
      author: 'Ananya S. (Photographer)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      item: 'Sony FE 70-200mm f/2.8 GM II Lens',
      location: 'Bandra West, Mumbai',
      budget: '₹900/day',
      dates: 'Dec 6 – Dec 8',
      replies: 2,
      status: 'Open'
    },
    {
      id: 'bounty-2',
      author: 'Nikhil R. (Music Producer)',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      item: 'Fog / Smoke Machine + Strobe Lights for Shoot',
      location: 'Indiranagar, Bengaluru',
      budget: '₹500/day',
      dates: 'This Saturday Night',
      replies: 4,
      status: 'Offers Received'
    },
    {
      id: 'bounty-3',
      author: 'Rohan M. (Architect)',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
      item: 'Bosch High-Precision Rotary Hammer Drill with Dust Extractor',
      location: 'Hauz Khas, New Delhi',
      budget: '₹200/day',
      dates: 'Tomorrow 9 AM',
      replies: 1,
      status: 'Open'
    }
  ]);

  const handlePostBounty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestText.trim()) return;

    setBounties([
      {
        id: `bounty-${Date.now()}`,
        author: 'You (Devika Krishnan)',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
        item: requestText.trim(),
        location: 'Bengaluru (Nearby)',
        budget: budget ? `₹${budget}/day` : 'Flexible Budget',
        dates: 'Needed This Weekend',
        replies: 0,
        status: 'Open'
      },
      ...bounties
    ]);

    setRequestText('');
    setBudget('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <div className="bg-white border-2 border-[#171717] brut-shadow p-4 sm:p-6 mb-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-4 border-b-2 border-[#171717] gap-2">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#171717]" />
          <div>
            <h3 className="font-display font-black text-base uppercase tracking-wider text-[#171717]">
              Neighborhood Wanted Board ("Looking to Rent")
            </h3>
            <p className="text-xs text-[#777777]">
              Can't find a specific tool, lens, or device? Post a request and nearby owners will offer theirs!
            </p>
          </div>
        </div>
        <span className="text-xs font-black uppercase bg-[#FFF8DB] px-2.5 py-1 border border-[#171717] self-start sm:self-auto">
          P2P Request Desk
        </span>
      </div>

      {/* Post a Request Input Form */}
      <form onSubmit={handlePostBounty} className="bg-[#FFFDF5] p-3 sm:p-4 border-2 border-[#171717] mb-5">
        <p className="text-xs font-black uppercase text-[#171717] mb-2">
          Post what you're looking to borrow:
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            required
            placeholder='e.g. "Looking for Rode Wireless Go II mic for a podcast shoot tomorrow..."'
            value={requestText}
            onChange={(e) => setRequestText(e.target.value)}
            className="flex-1 px-3 py-2 bg-white border border-[#171717] text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#FFD43B]"
          />
          <input
            type="text"
            placeholder="Budget (e.g. ₹400/day)"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full sm:w-44 px-3 py-2 bg-white border border-[#171717] text-xs font-semibold focus:outline-none"
          />
          <button
            type="submit"
            className="px-5 py-2 bg-[#FFD43B] hover:bg-[#F5C82A] text-[#171717] font-black text-xs uppercase tracking-wider border border-[#171717] shrink-0"
          >
            Post Request
          </button>
        </div>
        {submitted && (
          <p className="text-xs text-emerald-700 font-bold mt-2 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" />
            <span>Your request has been broadcasted to verified neighbors in Bengaluru!</span>
          </p>
        )}
      </form>

      {/* Live Community Bounties Feed */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {bounties.map((b) => (
          <div
            key={b.id}
            className="bg-[#FFFDF5] border border-[#171717] p-3.5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E8E4D8]">
                <div className="flex items-center gap-2">
                  <img src={b.avatar} alt={b.author} className="w-6 h-6 rounded-full object-cover border border-[#171717]" />
                  <span className="text-[11px] font-bold text-[#171717] truncate max-w-[130px]">{b.author}</span>
                </div>
                <span className="text-[9px] font-black uppercase bg-[#FFD43B] px-1.5 py-0.2 border border-[#171717]">
                  {b.status}
                </span>
              </div>

              <h4 className="font-display font-extrabold text-xs sm:text-sm text-[#171717] leading-snug mb-2">
                "{b.item}"
              </h4>

              <div className="space-y-1 text-[11px] text-[#777777]">
                <p className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#171717]" />
                  <span>{b.location}</span>
                </p>
                <p className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#171717]" />
                  <span>Needed: <strong>{b.dates}</strong></span>
                </p>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-[#E8E4D8] flex items-center justify-between">
              <span className="font-display font-black text-xs text-[#171717]">
                Budget: {b.budget}
              </span>
              <button
                onClick={() => alert(`Offer item for: ${b.item}\n\nConnecting you with ${b.author}...`)}
                className="px-2.5 py-1 bg-[#171717] text-[#FFD43B] font-bold text-[10px] uppercase border border-[#171717] hover:bg-neutral-800"
              >
                I Have This (Offer)
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
