import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageSquare, ChevronDown } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: string) => void;
}

const ROTATING_TAGS = [
  'AI-Powered Compliance Intelligence',
  'Future of E-Invoice Automation',
  'Smart ERP & Tax Integration Platform',
  'AI-Augmented Implementation Teams',
  'Enterprise Compliance Simplified',
  'Supply Chain Automation Intelligence Systems',
  'Next-Gen E-Invoice Ecosystem',
  'Digital Compliance Made Intelligent',
  'Automating Global Invoice Compliance',
  'Where AI Meets E-Invoice Transformation',
];

const STATS = [
  { value: '40%', label: 'Faster Implementation' },
  { value: '35%', label: 'Cost Reduction' },
  { value: '99.9%', label: 'Compliance Rate' },
  { value: '50+', label: 'ERP Integrations' },
];

const WA_NUMBER = '971556553467';
const WA_MSG = encodeURIComponent('Hi SCAISYS team, I am interested in your e-invoice implementation support.');

export default function Hero({ onNavigate }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [tagIdx, setTagIdx] = useState(0);
  const [tagVisible, setTagVisible] = useState(true);
  const [counters, setCounters] = useState([0, 0, 0, 0]);
  const counterTargets = [40, 35, 999, 50];

  /* ── Rotating taglines ── */
  useEffect(() => {
    const interval = setInterval(() => {
      setTagVisible(false);
      setTimeout(() => {
        setTagIdx(i => (i + 1) % ROTATING_TAGS.length);
        setTagVisible(true);
      }, 400);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  /* ── Animated counters ── */
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      const t = step / steps;
      const ease = 1 - Math.pow(1 - t, 3);
      setCounters(counterTargets.map(target => Math.round(target * ease)));
      if (step >= steps) clearInterval(interval);
    }, duration / steps);
    return () => clearInterval(interval);
  }, []);

  /* ── Mouse follow gradient ── */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  /* ── Canvas particle network ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    type Particle = { x: number; y: number; vx: number; vy: number; r: number; alpha: number; color: string };
    const particles: Particle[] = [];

    const COLORS = [
      'rgba(14,165,233,',
      'rgba(34,211,238,',
      'rgba(139,92,246,',
    ];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.4,
        alpha: Math.random() * 0.6 + 0.1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      /* Mouse glow */
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const grd = ctx.createRadialGradient(mx, my, 0, mx, my, 280);
      grd.addColorStop(0, 'rgba(14,165,233,0.04)');
      grd.addColorStop(1, 'transparent');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(14,165,233,${0.07 * (1 - d / 130)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  const formatCounter = (idx: number, val: number) => {
    if (idx === 2) return val >= 999 ? '99.9%' : `${(val / 10).toFixed(1)}%`;
    if (idx === 3) return val >= 50 ? '50+' : `${val}+`;
    return `${val}%`;
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#020810]">
      {/* Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Background layers */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.025]" style={{
          backgroundImage: 'linear-gradient(rgba(14,165,233,1) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,1) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }} />
        {/* Orbs */}
        <div className="absolute top-20 left-[15%] w-[500px] h-[500px] rounded-full anim-orb"
          style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)' }} />
        <div className="absolute bottom-20 right-[10%] w-[400px] h-[400px] rounded-full anim-orb"
          style={{ animationDelay: '-5s', background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.04) 0%, transparent 65%)' }} />

        {/* Rotating ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#0ea5e9]/10 anim-spin" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full border border-[#8b5cf6]/8 anim-spin-r" />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center mb-16">

          {/* Animated rotating badge */}
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#0ea5e9]/25 bg-[#0ea5e9]/8 mb-8 anim-slide-up overflow-hidden" style={{ minWidth: '320px', justifyContent: 'center' }}>
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0ea5e9] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0ea5e9]" />
            </span>
            <span
              className="text-[#7dd3fc] text-xs font-semibold uppercase tracking-widest transition-all duration-500"
              style={{
                opacity: tagVisible ? 1 : 0,
                transform: tagVisible ? 'translateY(0)' : 'translateY(6px)',
                transition: 'opacity 0.45s ease, transform 0.45s ease',
              }}
            >
              {ROTATING_TAGS[tagIdx]}
            </span>
          </div>

          {/* SCAISYS brand name — large animated */}
          <div className="relative mb-2">
            <h1
              className="text-7xl sm:text-8xl lg:text-[9rem] xl:text-[10rem] font-black tracking-tighter leading-none select-none"
              style={{
                background: 'linear-gradient(135deg, #0ea5e9 0%, #22d3ee 30%, #ffffff 50%, #38bdf8 70%, #8b5cf6 100%)',
                backgroundSize: '200% 200%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'gradientShift 6s ease infinite',
                filter: 'drop-shadow(0 0 40px rgba(14,165,233,0.3))',
              }}
            >
              SCAISYS
            </h1>
            {/* Glow underlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-7xl sm:text-8xl lg:text-[9rem] xl:text-[10rem] font-black tracking-tighter leading-none text-[#0ea5e9] blur-2xl opacity-20 select-none">
                SCAISYS
              </div>
            </div>
          </div>

          {/* Full company name */}
          <p className="text-white/40 text-sm sm:text-base tracking-[0.3em] uppercase font-medium mb-6">
            Supply Chain Automation Intelligence Systems
          </p>

          {/* Main headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.2] tracking-tight max-w-3xl mx-auto mb-6">
            AI Enabled{' '}
            <span className="text-gradient-blue">E-Invoice</span>{' '}
            Implementation Platform
          </h2>

          {/* Sub-headline */}
          <p className="text-white/55 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
            We make e-invoice implementation{' '}
            <span className="text-white font-medium">compliant, faster, cheaper, and flexible</span>{' '}
            through our AI-enabled platform and AI-augmented implementation teams.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <button
              onClick={() => onNavigate('ai-advisor')}
              className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-semibold text-white btn-glow-blue text-base"
            >
              <MessageSquare size={18} />
              Talk to AI Advisor
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
            </button>
            <button
              onClick={() => onNavigate('who-are-you')}
              className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/12 hover:border-white/25 text-base transition-all duration-300 hover:-translate-y-0.5"
            >
              Explore Solutions
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200 opacity-60" />
            </button>
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-semibold text-green-400 bg-green-500/8 hover:bg-green-500/15 border border-green-500/20 hover:border-green-500/40 text-base transition-all duration-300 hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-current w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className="glass-card rounded-2xl p-5 text-center hover:border-[#0ea5e9]/30 hover:bg-[#0ea5e9]/5 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="text-2xl sm:text-3xl font-black text-gradient-blue mb-1 tabular-nums">
                  {formatCounter(idx, counters[idx])}
                </div>
                <div className="text-white/50 text-xs font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating AI cards */}
        <div className="hidden lg:flex justify-center gap-5 mt-4">
          {[
            { title: 'ZATCA Compliant', sub: 'Phase 1 & 2 Ready', color: 'blue' },
            { title: 'AI Document Parser', sub: 'Zero Manual Entry', color: 'cyan' },
            { title: 'ERP Connector', sub: 'SAP, Oracle, Odoo & more', color: 'purple' },
          ].map((card, i) => (
            <div
              key={card.title}
              className={`glass-card rounded-2xl px-6 py-4 flex items-center gap-3 hover:scale-105 transition-all duration-300 cursor-default ${
                i === 0 ? 'anim-float' : i === 1 ? 'anim-float2' : 'anim-float'
              }`}
              style={{ animationDelay: `${i * 0.8}s` }}
            >
              <div className={`w-2.5 h-2.5 rounded-full ${
                card.color === 'blue' ? 'bg-[#0ea5e9]' :
                card.color === 'cyan' ? 'bg-[#22d3ee]' : 'bg-[#8b5cf6]'
              } anim-glow`} />
              <div>
                <div className="text-white font-semibold text-sm">{card.title}</div>
                <div className="text-white/45 text-xs">{card.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={() => onNavigate('who-are-you')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/30 hover:text-white/60 transition-colors z-10 animate-bounce"
        aria-label="Scroll down"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={18} />
      </button>
    </section>
  );
}
