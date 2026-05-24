import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, LogIn } from 'lucide-react';

interface NavbarProps {
  onNavigate: (section: string) => void;
  currentUser: { email: string; role: string } | null;
  onLogout: () => void;
}

const navLinks = [
  { label: 'Home', section: 'hero' },
  { label: 'Solutions', section: 'who-are-you' },
  { label: 'Knowledge Hub', section: 'knowledge' },
  { label: 'AI Advisor', section: 'ai-advisor' },
  { label: 'FAQ', section: 'faq' },
  { label: 'Contact', section: 'contact' },
];

export default function Navbar({ onNavigate, currentUser, onLogout }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (section: string) => {
    onNavigate(section);
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#040d1a]/96 backdrop-blur-xl shadow-2xl shadow-black/30 border-b border-[#0ea5e9]/10' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <button onClick={() => handleNav('hero')} className="flex items-center gap-3 group">
            <img
              src="/WhatsApp_Image_2026-05-22_at_6.49.22_PM-removebg-preview.png"
              alt="SCAISYS"
              className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              style={{ maxWidth: '220px' }}
            />
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.section}
                onClick={() => handleNav(link.section)}
                className="text-white/80 hover:text-white text-sm font-medium transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0ea5e9] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0ea5e9] rounded-lg hover:bg-[#0284c7] transition-colors"
                >
                  <span className="truncate max-w-[120px]">{currentUser.email.split('@')[0]}</span>
                  <ChevronDown size={14} />
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-[#071428] border border-white/10 rounded-xl shadow-xl overflow-hidden">
                    <button
                      onClick={() => { handleNav('dashboard'); setDropdownOpen(false); }}
                      className="w-full text-left px-4 py-3 text-sm text-white/80 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      Dashboard
                    </button>
                    <button
                      onClick={() => { onLogout(); setDropdownOpen(false); }}
                      className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-white/5 transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => handleNav('login')}
                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0ea5e9] rounded-lg hover:bg-[#0284c7] transition-colors"
              >
                <LogIn size={16} />
                Login
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-[#040d1a]/98 backdrop-blur-md border-t border-white/5 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.section}
              onClick={() => handleNav(link.section)}
              className="block w-full text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-colors text-sm font-medium"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            {currentUser ? (
              <>
                <button onClick={() => handleNav('dashboard')} className="w-full px-4 py-3 text-sm font-semibold text-white bg-[#0ea5e9] rounded-lg">
                  Dashboard
                </button>
                <button onClick={onLogout} className="w-full px-4 py-3 text-sm font-semibold text-red-400 border border-red-500/30 rounded-lg">
                  Sign Out
                </button>
              </>
            ) : (
              <button
                onClick={() => handleNav('login')}
                className="w-full px-4 py-3 text-sm font-semibold text-white bg-[#0ea5e9] rounded-lg flex items-center justify-center gap-2"
              >
                <LogIn size={16} /> Login
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
