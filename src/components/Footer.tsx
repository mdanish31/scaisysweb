import { Mail, Phone, MapPin, Linkedin, Twitter, Globe } from 'lucide-react';

interface FooterProps {
  onNavigate: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#020810] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img
              src="/WhatsApp_Image_2026-05-22_at_6.49.22_PM-removebg-preview.png"
              alt="SCAISYS"
              className="h-12 w-auto object-contain mb-4"
              style={{ maxWidth: '160px' }}
            />
            <p className="text-white/50 text-sm leading-relaxed">
              AI-enabled e-invoice implementation platform making compliance faster, cheaper, and flexible.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#0ea5e9]/20 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#0ea5e9] transition-all">
                <Linkedin size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#0ea5e9]/20 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#0ea5e9] transition-all">
                <Twitter size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#0ea5e9]/20 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#0ea5e9] transition-all">
                <Globe size={14} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">Platform</h4>
            <ul className="space-y-3">
              {[
                { label: 'AI Advisor', section: 'ai-advisor' },
                { label: 'Knowledge Hub', section: 'knowledge' },
                { label: 'Discussion Forum', section: 'knowledge' },
                { label: 'FAQ', section: 'faq' },
                { label: 'Contact Us', section: 'contact' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => onNavigate(item.section)}
                    className="text-white/50 hover:text-white text-sm transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">Solutions</h4>
            <ul className="space-y-3">
              {[
                { label: 'Corporate', section: 'who-are-you' },
                { label: 'E-Invoice Providers', section: 'who-are-you' },
                { label: 'ERP Product Companies', section: 'who-are-you' },
                { label: 'System Integrators', section: 'who-are-you' },
                { label: 'Channel Partners', section: 'login' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => onNavigate(item.section)}
                    className="text-white/50 hover:text-white text-sm transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-[#0ea5e9] shrink-0" />
                <a href="mailto:afrozwalile@gmail.com" className="text-white/50 hover:text-white text-sm transition-colors">
                  afrozwalile@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-[#0ea5e9] shrink-0" />
                <a href="tel:+971556553467" className="text-white/50 hover:text-white text-sm transition-colors">
                  +971 55 655 3467
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-[#0ea5e9] shrink-0 mt-0.5" />
                <span className="text-white/50 text-sm">United Arab Emirates</span>
              </li>
            </ul>
            <button
              onClick={() => onNavigate('contact')}
              className="mt-6 w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#0ea5e9]/20 border border-[#0ea5e9]/30 rounded-lg hover:bg-[#0ea5e9]/30 transition-all"
            >
              Get In Touch
            </button>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} SCAISYS. All rights reserved. Supply Chain Automation Intelligence.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
