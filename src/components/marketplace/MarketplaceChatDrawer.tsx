import React, { useState } from 'react';
import { MessageSquare, X, Send, User, CheckCheck, Clock } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const MarketplaceChatDrawer: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { selectedProduct, user } = useStore();
  const [messages, setMessages] = useState([
    {
      sender: 'lender',
      text: `Hi! Thanks for checking out ${selectedProduct ? selectedProduct.title : 'this item'}. It's in mint condition, cleaned, and ready for pickup today. Let me know if you have questions about accessories or dates!`,
      time: '11:02 AM'
    }
  ]);
  const [inputText, setInputText] = useState('');

  if (!isOpen || !selectedProduct) return null;

  const quickReplies = [
    'Is it available for pickup today?',
    'Does it include battery charger and case?',
    'Can I extend rental by 2 more days?'
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const newMsg = {
      sender: 'renter',
      text: text.trim(),
      time: 'Just now'
    };

    setMessages(prev => [...prev, newMsg]);
    setInputText('');

    // Simulate smart lender reply
    setTimeout(() => {
      let reply = 'Yes, absolutely! Everything is verified, charged, and includes the padded hardcase. I can hand it over anytime after 2 PM!';
      if (text.includes('extend')) {
        reply = 'Sure! Extensions are discounted at 15% off standard daily rate through the app.';
      }
      setMessages(prev => [...prev, {
        sender: 'lender',
        text: reply,
        time: 'Just now'
      }]);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-xs"></div>

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-[#FFFDF5] border-l-3 border-[#171717] h-full flex flex-col justify-between z-10 shadow-2xl">
        
        {/* Header */}
        <div className="p-4 bg-[#171717] text-white flex items-center justify-between border-b-2 border-[#171717]">
          <div className="flex items-center gap-3">
            <img
              src={selectedProduct.lenderAvatar}
              alt={selectedProduct.lenderName}
              className="w-9 h-9 rounded-full object-cover border-2 border-[#FFD43B]"
            />
            <div>
              <h4 className="font-display font-black text-xs text-white leading-tight">
                {selectedProduct.lenderName} (Lender)
              </h4>
              <p className="text-[10px] text-emerald-400 flex items-center gap-1 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Online • Responds in &lt;10 mins</span>
              </p>
            </div>
          </div>

          <button onClick={onClose} className="p-1 hover:bg-neutral-800 text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Snapshot Bar */}
        <div className="p-2.5 bg-[#FFF8DB] border-b border-[#171717] flex items-center gap-2.5">
          <img
            src={selectedProduct.images[0]}
            alt={selectedProduct.title}
            className="w-10 h-10 object-cover border border-[#171717] shrink-0"
          />
          <div className="truncate text-xs">
            <p className="font-bold text-[#171717] truncate">{selectedProduct.title}</p>
            <p className="text-[10px] text-[#777777]">₹{selectedProduct.dailyPrice}/day • {selectedProduct.location}</p>
          </div>
        </div>

        {/* Messages Body */}
        <div className="p-4 flex-1 overflow-y-auto space-y-3">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${m.sender === 'renter' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] p-3 text-xs leading-relaxed border-2 ${
                  m.sender === 'renter'
                    ? 'bg-[#FFD43B] text-[#171717] border-[#171717] rounded-tl-xl rounded-tr-xl rounded-bl-xl font-bold'
                    : 'bg-white text-[#171717] border-[#171717] rounded-tl-xl rounded-tr-xl rounded-br-xl font-medium shadow-sm'
                }`}
              >
                {m.text}
              </div>
              <span className="text-[9px] text-[#777777] mt-0.5 px-1">{m.time}</span>
            </div>
          ))}
        </div>

        {/* Quick Question Chips */}
        <div className="p-2.5 bg-white border-t border-[#E8E4D8] overflow-x-auto flex gap-1.5 scrollbar-none">
          {quickReplies.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSend(q)}
              className="text-[10px] font-bold text-[#171717] bg-[#FFF8DB] hover:bg-[#FFD43B] px-2.5 py-1 rounded-full border border-[#171717] whitespace-nowrap"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t-2 border-[#171717] flex gap-2">
          <input
            type="text"
            placeholder="Type a message to the lender..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(inputText)}
            className="flex-1 px-3 py-2 bg-[#FFFDF5] border border-[#171717] text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#FFD43B]"
          />
          <button
            onClick={() => handleSend(inputText)}
            className="px-4 py-2 bg-[#FFD43B] text-[#171717] font-black border-2 border-[#171717] hover:bg-[#F5C82A]"
          >
            <Send className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

      </div>
    </div>
  );
};
