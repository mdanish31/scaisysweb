import { useState } from 'react';
import { Building2, FileText, Code2, Network, Briefcase, Users, ArrowRight, X } from 'lucide-react';
import ContactForm from './ContactForm';

const categories = [
  {
    key: 'corporate',
    label: 'Corporate',
    icon: Building2,
    color: '#0ea5e9',
    bgColor: 'from-[#0ea5e9]/10 to-[#0369a1]/5',
    borderColor: 'border-[#0ea5e9]/20',
    hoverBorder: 'hover:border-[#0ea5e9]/60',
    description: 'Large enterprises needing compliant, scalable e-invoice integration with existing ERP systems. We handle end-to-end implementation with zero disruption.',
    benefits: ['SAP / Oracle / Dynamics 365 connectors', 'Multi-entity, multi-country support', 'Dedicated implementation team', 'Ongoing compliance monitoring'],
  },
  {
    key: 'sme',
    label: 'SME',
    icon: Briefcase,
    color: '#f97316',
    bgColor: 'from-[#f97316]/10 to-[#ea580c]/5',
    borderColor: 'border-[#f97316]/20',
    hoverBorder: 'hover:border-[#f97316]/60',
    description: 'Small and medium enterprises that need affordable, fast e-invoice compliance without the complexity of enterprise solutions.',
    benefits: ['Affordable subscription plans', 'Quick 5-day onboarding', 'Simple self-service portal', 'Compliance reporting included'],
  },
  {
    key: 'e_invoice_provider',
    label: 'E-Invoice Provider / ASP',
    icon: FileText,
    color: '#22d3ee',
    bgColor: 'from-[#22d3ee]/10 to-[#0891b2]/5',
    borderColor: 'border-[#22d3ee]/20',
    hoverBorder: 'hover:border-[#22d3ee]/60',
    description: 'ASPs and e-invoice service providers looking to enhance their platform with AI capabilities and expand into new markets rapidly.',
    benefits: ['White-label AI engine', 'API-first architecture', 'Regulatory update automation', 'Revenue sharing program'],
  },
  {
    key: 'erp_product_company',
    label: 'ERP Product Company',
    icon: Code2,
    color: '#34d399',
    bgColor: 'from-[#34d399]/10 to-[#059669]/5',
    borderColor: 'border-[#34d399]/20',
    hoverBorder: 'hover:border-[#34d399]/60',
    description: 'ERP vendors wanting to add certified e-invoice compliance to their product suite without building from scratch.',
    benefits: ['Plug-in connector SDK', 'Certification support', 'Co-marketing opportunities', 'Technical integration support'],
  },
  {
    key: 'system_integrator',
    label: 'System Integrator',
    icon: Network,
    color: '#f59e0b',
    bgColor: 'from-[#f59e0b]/10 to-[#d97706]/5',
    borderColor: 'border-[#f59e0b]/20',
    hoverBorder: 'hover:border-[#f59e0b]/60',
    description: 'SI firms delivering digital transformation projects who need a reliable, fast-to-deploy e-invoice component in their solution stack.',
    benefits: ['Project-based licensing', 'Training & certification', 'Channel partner program', 'Lead referral incentives'],
  },
  {
    key: 'channel_partner',
    label: 'Channel Partner',
    icon: Users,
    color: '#a78bfa',
    bgColor: 'from-[#a78bfa]/10 to-[#7c3aed]/5',
    borderColor: 'border-[#a78bfa]/20',
    hoverBorder: 'hover:border-[#a78bfa]/60',
    description: 'Consultants, resellers, and advisory firms that want to earn revenue by referring or co-delivering e-invoice projects with SCAISYS.',
    benefits: ['Attractive referral commissions', 'Co-selling support & tools', 'Dedicated partner portal', 'Joint marketing materials'],
  },
];

interface WhoAreYouProps {
  onNavigate: (section: string) => void;
}

export default function WhoAreYou({ onNavigate }: WhoAreYouProps) {
  const [activeContact, setActiveContact] = useState<string | null>(null);

  return (
    <section id="who-are-you" className="relative py-24 bg-[#020810]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0ea5e9]/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0ea5e9]/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0ea5e9]/20 bg-[#0ea5e9]/5 text-[#7dd3fc] text-xs font-semibold uppercase tracking-wider mb-6">
            Solutions For Every Stakeholder
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Click Here If You Are A...
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            SCAISYS delivers tailored e-invoice implementation solutions for every type of organization in the e-invoice ecosystem.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.key}
              className={`group relative p-8 rounded-2xl border ${cat.borderColor} ${cat.hoverBorder} bg-gradient-to-br ${cat.bgColor} backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
              style={{ boxShadow: `0 0 0 0 ${cat.color}00` }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${cat.color}20`, border: `1px solid ${cat.color}40` }}
              >
                <cat.icon size={24} style={{ color: cat.color }} />
              </div>

              {/* Content */}
              <h3 className="text-white text-2xl font-bold mb-3">{cat.label}</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-5">{cat.description}</p>

              {/* Benefits */}
              <ul className="space-y-2 mb-6">
                {cat.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2 text-white/70 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                    {benefit}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => setActiveContact(cat.key)}
                className="group/btn flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-all duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: `${cat.color}20`, border: `1px solid ${cat.color}40` }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = `${cat.color}30`; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = `${cat.color}20`; }}
              >
                Get Started
                <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Modal */}
      {activeContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-[#040d1a] border border-white/10 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveContact(null)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all"
            >
              <X size={16} />
            </button>
            <div className="p-6">
              <ContactForm
                preselectedType={activeContact}
                onSuccess={() => setActiveContact(null)}
                embedded
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
