import React, { useState, useEffect } from 'react';
import { 
  Repeat, 
  Search, 
  User, 
  ArrowRight, 
  ShieldCheck, 
  PlusCircle, 
  Layers,
  Menu,
  X,
  ShoppingBag,
  ExternalLink
} from 'lucide-react';
import { useStore } from '../store/useStore';

export const Navbar: React.FC = () => {
  const { 
    user, 
    isAuthenticated,
    activeRole, 
    switchRole, 
    openAuthModal, 
    openDashboardModal, 
    openListProductModal,
    setCurrentView,
    logout
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#FFFDF5]/95 backdrop-blur-md border-b-2 border-[#171717] shadow-sm py-3' 
          : 'bg-[#FFFDF5] border-b border-[#E8E4D8] py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Left: Brand Identity */}
          <a href="#home" className="flex items-center gap-3 group">
            {/* Minimal yellow brand symbol */}
            <div className="relative w-10 h-10 bg-[#171717] border-2 border-[#171717] flex items-center justify-center font-black text-xl transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[3px_3px_0px_#FFD43B]">
              <span className="text-[#FFD43B] font-display">R</span>
              <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-[#FFD43B] border border-[#171717] flex items-center justify-center">
                <Repeat className="w-2.5 h-2.5 text-[#171717] stroke-[3]" />
              </div>
            </div>

            <div className="flex flex-col">
              <span className="font-display font-extrabold text-xl tracking-tight text-[#171717]">
                RENT & RETURNS
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#777777] -mt-1">
                Don't Buy. Just Rent.
              </span>
            </div>
          </a>

          {/* Center: Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            <a 
              href="#home" 
              className="text-xs font-bold uppercase tracking-wider text-[#171717] hover:text-[#FFD43B] hover:bg-[#171717] px-2.5 py-1 rounded transition-colors"
            >
              Home
            </a>
            <a 
              href="#categories" 
              className="text-xs font-bold uppercase tracking-wider text-[#171717] hover:text-[#FFD43B] hover:bg-[#171717] px-2.5 py-1 rounded transition-colors"
            >
              Categories
            </a>
            <a 
              href="#explore" 
              className="text-xs font-bold uppercase tracking-wider text-[#171717] hover:text-[#FFD43B] hover:bg-[#171717] px-2.5 py-1 rounded transition-colors"
            >
              Featured Gear
            </a>
            <a 
              href="#how-it-works" 
              className="text-xs font-bold uppercase tracking-wider text-[#171717] hover:text-[#FFD43B] hover:bg-[#171717] px-2.5 py-1 rounded transition-colors"
            >
              How It Works
            </a>
            <a 
              href="#calculator" 
              className="text-xs font-bold uppercase tracking-wider text-[#171717] hover:text-[#FFD43B] hover:bg-[#171717] px-2.5 py-1 rounded transition-colors"
            >
              Earnings Calculator
            </a>
            <a 
              href="#trust" 
              className="text-xs font-bold uppercase tracking-wider text-[#171717] hover:text-[#FFD43B] hover:bg-[#171717] px-2.5 py-1 rounded transition-colors"
            >
              Trust & Safety
            </a>
          </nav>

          {/* Right: Auth & Go To Marketplace Button */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* The Main Portal Switch: Enter Marketplace Button */}
            <button
              onClick={() => {
                if (!isAuthenticated) {
                  openAuthModal('login');
                } else {
                  setCurrentView('marketplace');
                }
              }}
              className="brut-button flex items-center gap-2 px-4 py-2 bg-[#FFD43B] hover:bg-[#F5C82A] text-[#171717] font-black text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow-sm"
              title="Enter Amazon-style Rental Marketplace"
            >
              <ShoppingBag className="w-4 h-4 stroke-[2.5]" />
              <span>Go to Marketplace</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
            </button>

            {/* Auth Buttons or User Avatar */}
            {isAuthenticated && user ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={openDashboardModal}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 bg-white border-2 border-[#171717] brut-shadow-sm hover:-translate-y-0.5 transition-transform"
                >
                  <img 
                    src={user.avatar} 
                    alt={user.name} 
                    className="w-6 h-6 rounded-full object-cover border border-[#171717]"
                  />
                  <span className="text-xs font-bold text-[#171717] truncate max-w-[90px]">
                    {user.name.split(' ')[0]}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                </button>
                <button
                  onClick={logout}
                  className="text-xs font-bold text-[#777777] hover:text-red-600 px-2 py-1"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openAuthModal('login')}
                  className="text-xs font-bold px-3 py-2 text-[#171717] hover:underline"
                >
                  Log In
                </button>
                <button
                  onClick={() => openAuthModal('signup')}
                  className="px-4 py-2 bg-[#171717] text-[#FFD43B] hover:bg-[#242424] font-black text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow-sm transition-all hover:-translate-y-0.5"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => {
                if (!isAuthenticated) openAuthModal('login');
                else setCurrentView('marketplace');
              }}
              className="text-xs px-3 py-1 bg-[#FFD43B] font-black border-2 border-[#171717]"
            >
              Marketplace
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border-2 border-[#171717] bg-white text-[#171717]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t-2 border-[#171717] pb-4 flex flex-col gap-3 bg-[#FFFDF5]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (!isAuthenticated) openAuthModal('login');
                else setCurrentView('marketplace');
              }}
              className="w-full py-3 text-center font-black text-xs uppercase bg-[#FFD43B] text-[#171717] border-2 border-[#171717] brut-shadow-sm"
            >
              Enter Amazon-Style Marketplace →
            </button>
            <a 
              href="#home" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold text-[#171717] py-2 border-b border-[#E8E4D8]"
            >
              Home
            </a>
            <a 
              href="#categories" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold text-[#171717] py-2 border-b border-[#E8E4D8]"
            >
              Categories
            </a>
            <a 
              href="#explore" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold text-[#171717] py-2 border-b border-[#E8E4D8]"
            >
              Featured Gear
            </a>
            <a 
              href="#how-it-works" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold text-[#171717] py-2 border-b border-[#E8E4D8]"
            >
              How It Works
            </a>
            <a 
              href="#calculator" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold text-[#171717] py-2 border-b border-[#E8E4D8]"
            >
              Earnings Calculator
            </a>
            
            <div className="pt-2 flex flex-col gap-2">
              {!isAuthenticated ? (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAuthModal('login');
                  }}
                  className="w-full py-2.5 text-center font-bold text-xs uppercase bg-[#171717] text-[#FFD43B] border-2 border-[#171717]"
                >
                  Log In / Sign Up
                </button>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openDashboardModal();
                  }}
                  className="w-full py-2.5 text-center font-bold text-xs uppercase bg-[#171717] text-[#FFD43B] border-2 border-[#171717]"
                >
                  Open Dashboard
                </button>
              )}
            </div>
          </div>
        )}

      </div>
    </header>
  );
};
