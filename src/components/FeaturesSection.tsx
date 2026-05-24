import { Zap, Shield, DollarSign, RefreshCw, Brain, Globe, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'AI-Enabled Platform',
    description: 'Our proprietary AI engine handles data validation, compliance checks, and error detection automatically — reducing manual effort by 90%.',
    color: '#0ea5e9',
  },
  {
    icon: Zap,
    title: '40% Faster Implementation',
    description: 'Pre-built ERP connectors and AI-augmented teams slash implementation timelines dramatically compared to traditional approaches.',
    color: '#22d3ee',
  },
  {
    icon: Shield,
    title: '99.9% Compliance Rate',
    description: 'Continuous compliance monitoring ensures your invoices always meet the latest regulatory requirements across all mandates.',
    color: '#34d399',
  },
  {
    icon: DollarSign,
    title: '35% Cost Reduction',
    description: 'Automation and AI reduce the human effort required, making enterprise-grade implementation affordable for every business size.',
    color: '#f59e0b',
  },
  {
    icon: RefreshCw,
    title: 'Auto-Regulatory Updates',
    description: 'When regulations change, your platform updates automatically. No manual intervention, no compliance gaps, ever.',
    color: '#f472b6',
  },
  {
    icon: Globe,
    title: 'Multi-Country Support',
    description: 'From UAE and Saudi Arabia to European PEPPOL — SCAISYS handles multi-jurisdiction e-invoice requirements in one platform.',
    color: '#a78bfa',
  },
];

interface FeaturesSectionProps {
  onNavigate: (section: string) => void;
}

export default function FeaturesSection({ onNavigate }: FeaturesSectionProps) {
  return (
    <section className="relative py-24 bg-[#030b18]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0ea5e9]/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0ea5e9]/20 bg-[#0ea5e9]/5 text-[#7dd3fc] text-xs font-semibold uppercase tracking-wider mb-4">
            Why SCAISYS
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            The AI Advantage in E-Invoice
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Traditional e-invoice implementation is slow, costly, and error-prone. SCAISYS changes all of that.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-7 rounded-2xl bg-white/3 border border-white/8 hover:border-white/15 transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${feature.color}15`, border: `1px solid ${feature.color}30` }}
              >
                <feature.icon size={22} style={{ color: feature.color }} />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={() => onNavigate('contact')}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#0ea5e9]/25 hover:-translate-y-0.5"
          >
            Start Your Implementation Journey
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
