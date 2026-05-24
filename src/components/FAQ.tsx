import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';
import type { FAQ as FAQType } from '../lib/types';

const categoryLabels: Record<string, string> = {
  general: 'General',
  implementation: 'Implementation',
  erp: 'ERP Integration',
  partnership: 'Partnership',
  token: 'Token & Pricing',
  compliance: 'Compliance',
};

export default function FAQ() {
  const [faqs, setFaqs] = useState<FAQType[]>([]);
  const [filtered, setFiltered] = useState<FAQType[]>([]);
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    supabase.from('faqs').select('*').eq('is_published', true).order('sort_order').then(({ data }) => {
      setFaqs(data || []);
      setFiltered(data || []);
    });
  }, []);

  useEffect(() => {
    let result = faqs;
    if (activeCategory !== 'all') {
      result = result.filter(f => f.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(f =>
        f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
      );
    }
    setFiltered(result);
  }, [search, activeCategory, faqs]);

  const categories = ['all', ...Array.from(new Set(faqs.map(f => f.category)))];

  return (
    <section id="faq" className="relative py-24 bg-[#030b18]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0ea5e9]/20 bg-[#0ea5e9]/5 text-[#7dd3fc] text-xs font-semibold uppercase tracking-wider mb-4">
            Got Questions?
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-white/50 text-lg">
            Everything you need to know about e-invoice implementation with SCAISYS.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search questions..."
            className="w-full pl-11 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm transition-all"
          />
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-[#0ea5e9] text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {cat === 'all' ? 'All' : categoryLabels[cat] || cat}
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <HelpCircle size={40} className="text-white/20 mx-auto mb-4" />
              <p className="text-white/40">No questions found. Try a different search.</p>
            </div>
          ) : (
            filtered.map((faq) => (
              <div
                key={faq.id}
                className="rounded-2xl bg-white/3 border border-white/8 hover:border-[#0ea5e9]/20 transition-all duration-200 overflow-hidden"
              >
                <button
                  onClick={() => setActiveId(activeId === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-white/3 transition-colors"
                >
                  <span className="text-white font-medium text-sm leading-relaxed">{faq.question}</span>
                  <ChevronDown
                    size={16}
                    className={`text-white/40 shrink-0 transition-transform duration-200 ${activeId === faq.id ? 'rotate-180' : ''}`}
                  />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${activeId === faq.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="px-5 pb-5 border-t border-white/5">
                    <p className="text-white/60 text-sm leading-relaxed pt-4">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
