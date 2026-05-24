import { MessageCircle } from 'lucide-react';

const WA_NUMBER = '971556553467';
const WA_MESSAGE = encodeURIComponent('Hi SCAISYS team, I am interested in your e-invoice implementation support.');

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />
        <div className="relative flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-400 rounded-full shadow-lg shadow-green-500/30 transition-all duration-300 hover:scale-110">
          <MessageCircle size={26} className="text-white" fill="white" />
        </div>
      </div>
      <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-[#071428] text-white text-xs font-medium px-3 py-2 rounded-lg border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Chat on WhatsApp
      </div>
    </a>
  );
}
