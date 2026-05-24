import { Mail, Phone, MessageCircle } from 'lucide-react';
import ContactForm from './ContactForm';

const WA_NUMBER = '971556553467';
const WA_MESSAGE = encodeURIComponent('Hi SCAISYS team, I am interested in your e-invoice implementation support.');

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-24 bg-[#020810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left: Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0ea5e9]/20 bg-[#0ea5e9]/5 text-[#7dd3fc] text-xs font-semibold uppercase tracking-wider mb-4">
                Get In Touch
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Contact Us</h2>
              <p className="text-white/60 leading-relaxed">
                Ready to start your e-invoice implementation journey? Our team of experts is here to guide you every step of the way.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="mailto:afrozwalile@gmail.com"
                className="flex items-center gap-4 p-5 rounded-2xl bg-white/3 border border-white/8 hover:border-[#0ea5e9]/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0ea5e9]/10 border border-[#0ea5e9]/20 flex items-center justify-center group-hover:bg-[#0ea5e9]/20 transition-colors">
                  <Mail size={20} className="text-[#0ea5e9]" />
                </div>
                <div>
                  <div className="text-white/40 text-xs mb-0.5">Email Us</div>
                  <div className="text-white font-medium text-sm">afrozwalile@gmail.com</div>
                </div>
              </a>

              <a
                href="tel:+971556553467"
                className="flex items-center gap-4 p-5 rounded-2xl bg-white/3 border border-white/8 hover:border-[#0ea5e9]/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0ea5e9]/10 border border-[#0ea5e9]/20 flex items-center justify-center group-hover:bg-[#0ea5e9]/20 transition-colors">
                  <Phone size={20} className="text-[#0ea5e9]" />
                </div>
                <div>
                  <div className="text-white/40 text-xs mb-0.5">Call Us</div>
                  <div className="text-white font-medium text-sm">+971 55 655 3467</div>
                </div>
              </a>

              <a
                href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl bg-green-500/5 border border-green-500/20 hover:border-green-500/40 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                  <MessageCircle size={20} className="text-green-400" />
                </div>
                <div>
                  <div className="text-white/40 text-xs mb-0.5">WhatsApp</div>
                  <div className="text-white font-medium text-sm">Chat with us now</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3 bg-white/3 border border-white/8 rounded-2xl p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
