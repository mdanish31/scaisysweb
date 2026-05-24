import { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';
import {
  BookOpen, Bell, MessageSquare, Video, ExternalLink, ChevronRight,
  User, Send, Loader2, Plus, Cpu, BarChart2, Globe, FileCode,
  Lightbulb, Newspaper, TrendingUp, Search, Clock, Eye, Tag,
  ArrowRight, Flame, Star, Zap,
} from 'lucide-react';
import type { KnowledgeResource, ForumPost, WebinarRecording } from '../lib/types';

/* ── Types ── */
type Blog = {
  id: string; title: string; slug: string; excerpt: string;
  category: string; author_name: string; thumbnail_url: string;
  tags: string[]; views_count: number; published_at: string;
};
type NewsItem = {
  id: string; title: string; summary: string; category: string;
  source_url: string; thumbnail_url: string; published_at: string;
};

/* ── Tab config ── */
const TABS = [
  { key: 'regulations', label: 'Regulations', icon: BookOpen, color: '#0ea5e9', accent: 'blue' },
  { key: 'blogs', label: 'Blog Articles', icon: Lightbulb, color: '#f59e0b', accent: 'amber' },
  { key: 'einvoice_insights', label: 'E-Invoice Insights', icon: FileCode, color: '#22d3ee', accent: 'cyan' },
  { key: 'industry_updates', label: 'Industry Updates', icon: Globe, color: '#34d399', accent: 'green' },
  { key: 'erp_resources', label: 'ERP Resources', icon: BarChart2, color: '#f97316', accent: 'orange' },
  { key: 'ai_automation', label: 'AI & Automation', icon: Cpu, color: '#a78bfa', accent: 'purple' },
  { key: 'news', label: 'News', icon: Bell, color: '#f472b6', accent: 'pink' },
  { key: 'webinars', label: 'Webinars', icon: Video, color: '#ec4899', accent: 'pink' },
  { key: 'resources', label: 'Resources', icon: Newspaper, color: '#38bdf8', accent: 'sky' },
  { key: 'forum', label: 'Forum', icon: MessageSquare, color: '#fbbf24', accent: 'yellow' },
];

const KB_CAT: Record<string, string> = {
  regulations: 'regulation',
  einvoice_insights: 'E-Invoice Insights',
  industry_updates: 'Industry Updates',
  erp_resources: 'ERP Resources',
  ai_automation: 'AI Automation',
  resources: 'general',
};
const BLOG_CAT: Record<string, string> = {
  blogs: '',
  einvoice_insights: 'E-Invoice Insights',
  industry_updates: 'Industry Updates',
  erp_resources: 'ERP Resources',
  ai_automation: 'AI & Automation',
};

/* ── Skeleton card ── */
function SkeletonCard() {
  return (
    <div className="glass-card rounded-2xl overflow-hidden animate-pulse">
      <div className="h-44 bg-white/5" />
      <div className="p-5 space-y-3">
        <div className="h-3 bg-white/8 rounded w-1/3" />
        <div className="h-4 bg-white/8 rounded w-5/6" />
        <div className="h-4 bg-white/8 rounded w-4/6" />
        <div className="h-3 bg-white/5 rounded w-2/3" />
      </div>
    </div>
  );
}

/* ── News ticker ── */
function NewsTicker({ items }: { items: NewsItem[] }) {
  const tickerRef = useRef<HTMLDivElement>(null);
  if (!items.length) return null;
  const text = items.map(i => i.title).join('   ·   ');
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#f472b6]/20 bg-[#f472b6]/5 flex items-center gap-3 px-4 py-2.5 mb-6">
      <div className="shrink-0 flex items-center gap-1.5 text-[#f472b6] text-xs font-bold uppercase tracking-wider">
        <Flame size={12} className="animate-pulse" />
        <span>Live</span>
      </div>
      <div className="flex-1 overflow-hidden">
        <div
          ref={tickerRef}
          className="whitespace-nowrap text-white/60 text-xs"
          style={{ animation: 'ticker 40s linear infinite' }}
        >
          {text}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{text}
        </div>
      </div>
    </div>
  );
}

/* ── Featured article hero ── */
function FeaturedArticle({ item, color, onClick }: { item: Blog | KnowledgeResource; color: string; onClick?: () => void }) {
  const title = 'title' in item ? item.title : item.title;
  const excerpt = 'excerpt' in item ? item.excerpt : ('description' in item ? (item as KnowledgeResource).description : '');
  const category = item.category;
  const date = 'published_at' in item ? item.published_at : '';

  return (
    <div
      className="relative rounded-2xl overflow-hidden cursor-pointer group mb-8"
      style={{ background: `linear-gradient(135deg, rgba(4,13,26,0.95) 0%, rgba(4,13,26,0.8) 100%)` }}
      onClick={onClick}
    >
      {/* Gradient backdrop */}
      <div
        className="absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-30"
        style={{ background: `radial-gradient(ellipse at 30% 50%, ${color}40 0%, transparent 70%)` }}
      />
      <div className="absolute inset-0 border border-white/10 rounded-2xl group-hover:border-white/20 transition-colors duration-300" />

      <div className="relative p-8 md:p-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full"
            style={{ color, backgroundColor: `${color}18`, border: `1px solid ${color}30` }}>
            <Star size={10} /> Featured
          </span>
          <span className="text-xs font-semibold px-2 py-1 rounded-full bg-white/8 text-white/60">{category}</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-black text-white leading-tight mb-3 max-w-2xl group-hover:text-gradient-blue transition-all">
          {title}
        </h3>
        <p className="text-white/55 text-base leading-relaxed max-w-xl mb-5 line-clamp-2">{excerpt}</p>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-white/40 text-xs">
            <Clock size={11} />
            {date ? new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}
          </span>
          <span className="flex items-center gap-1.5 text-xs font-semibold transition-all group-hover:translate-x-1"
            style={{ color }}>
            Read Article <ArrowRight size={12} />
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── Article card ── */
function ArticleCard({ item, color, idx }: { item: Blog | KnowledgeResource; color: string; idx: number }) {
  const title = item.title;
  const excerpt = 'excerpt' in item ? item.excerpt : ('description' in item ? (item as KnowledgeResource).description : '');
  const category = item.category;
  const date = 'published_at' in item ? item.published_at : '';
  const tags = 'tags' in item ? (item as Blog).tags : [];

  return (
    <article
      className="group glass-card rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl reveal"
      style={{
        animationDelay: `${idx * 0.08}s`,
        boxShadow: `0 0 0 0 ${color}00`,
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = `0 0 30px ${color}15, 0 20px 40px rgba(0,0,0,0.3)`; (e.currentTarget as HTMLElement).style.borderColor = `${color}35`; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = ''; (e.currentTarget as HTMLElement).style.borderColor = ''; }}
    >
      {/* Thumbnail / gradient header */}
      <div className="relative h-40 overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${color}18 0%, ${color}08 50%, rgba(2,8,16,0.9) 100%)` }}>
        <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-30 transition-opacity">
          <div className="w-20 h-20 rounded-full" style={{ background: `radial-gradient(circle, ${color} 0%, transparent 70%)`, filter: 'blur(20px)' }} />
        </div>
        <div className="absolute top-3 left-3">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ color, backgroundColor: `${color}20`, border: `1px solid ${color}30` }}>
            {category}
          </span>
        </div>
        {date && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1 text-white/35 text-xs">
            <Clock size={10} />
            {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-white font-bold text-sm leading-snug mb-2 line-clamp-2 group-hover:opacity-90 transition-opacity" style={{ lineHeight: '1.4' }}>
          {title}
        </h3>
        <p className="text-white/45 text-xs leading-relaxed line-clamp-3 mb-4">{excerpt}</p>
        {tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {tags.slice(0, 3).map(tag => (
              <span key={tag} className="text-xs text-white/30 bg-white/5 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Tag size={8} />#{tag}
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="text-xs text-white/25">SCAISYS Team</span>
          <span className="flex items-center gap-1 text-xs font-semibold transition-all group-hover:translate-x-0.5" style={{ color }}>
            Read <ArrowRight size={10} />
          </span>
        </div>
      </div>
    </article>
  );
}

/* ── News card ── */
function NewsCard({ item, idx }: { item: NewsItem; idx: number }) {
  const CAT_COLORS: Record<string, string> = {
    Regulatory: '#f472b6', 'Company News': '#22d3ee', 'Product Update': '#34d399',
    'Industry News': '#f97316', default: '#a78bfa',
  };
  const color = CAT_COLORS[item.category] || CAT_COLORS.default;

  return (
    <div className="group glass-card rounded-xl p-5 cursor-pointer transition-all duration-300 hover:-translate-y-1 reveal"
      style={{ animationDelay: `${idx * 0.07}s` }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${color}35`; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = ''; }}>
      <div className="flex items-start gap-3">
        <div className="w-1 h-full min-h-[3rem] rounded-full shrink-0 mt-1" style={{ backgroundColor: color, minHeight: '3rem' }} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ color, backgroundColor: `${color}18` }}>
              {item.category}
            </span>
            <span className="text-white/30 text-xs flex items-center gap-1">
              <Clock size={9} />
              {item.published_at ? new Date(item.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}
            </span>
          </div>
          <h3 className="text-white font-semibold text-sm leading-snug mb-1.5 group-hover:opacity-90">{item.title}</h3>
          <p className="text-white/45 text-xs leading-relaxed line-clamp-2">{item.summary}</p>
          {item.source_url && (
            <a href={item.source_url} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-2 text-xs font-medium hover:underline" style={{ color }}>
              Source <ExternalLink size={9} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Trending topics ── */
function TrendingTopics({ color }: { color: string }) {
  const topics = [
    'ZATCA Phase 2', 'UAE FTA Mandate', 'PEPPOL 2025', 'AI Compliance',
    'SAP Integration', 'SME Onboarding', 'ViDA EU', 'ERP Connectors',
    'Digital VAT', 'Invoice Automation',
  ];
  return (
    <div className="glass-card rounded-2xl p-5 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp size={14} style={{ color }} />
        <span className="text-white/70 text-xs font-bold uppercase tracking-wider">Trending Topics</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {topics.map(t => (
          <button key={t} className="text-xs px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/55 hover:text-white border border-white/8 hover:border-white/20 transition-all duration-200">
            #{t}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── Category filter bar ── */
function CategoryFilter({ categories, active, onChange, color }: {
  categories: string[]; active: string; onChange: (c: string) => void; color: string;
}) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {['All', ...categories].map(cat => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className="text-xs px-3.5 py-1.5 rounded-full font-medium transition-all duration-200 border"
          style={active === cat
            ? { backgroundColor: color, borderColor: color, color: '#fff', boxShadow: `0 0 12px ${color}50` }
            : { backgroundColor: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.55)' }
          }
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

/* ── Forum form ── */
function ForumForm({ onPost, userId, userName }: { onPost: () => void; userId: string | null; userName: string }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;
    setLoading(true);
    try {
      await supabase.from('forum_posts').insert([{ author_id: userId, author_name: userName || 'User', title, content, category: 'general' }]);
      setTitle(''); setContent(''); onPost();
    } finally { setLoading(false); }
  };

  if (!userId) return (
    <div className="p-4 rounded-xl glass-card text-center mb-4">
      <p className="text-white/50 text-sm">Please log in to start a discussion.</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="p-5 rounded-xl glass-card space-y-3 mb-6">
      <h4 className="text-white font-semibold text-sm flex items-center gap-2">
        <Plus size={14} className="text-[#fbbf24]" /> Start a New Discussion
      </h4>
      <input value={title} onChange={e => setTitle(e.target.value)} required placeholder="Discussion title..."
        className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-[#fbbf24]/50 text-sm transition-all" />
      <textarea value={content} onChange={e => setContent(e.target.value)} required rows={3} placeholder="Share your question or insight..."
        className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-[#fbbf24]/50 text-sm resize-none transition-all" />
      <button type="submit" disabled={loading}
        className="flex items-center gap-2 px-5 py-2.5 bg-[#f59e0b] hover:bg-[#d97706] disabled:opacity-60 text-white font-semibold rounded-lg text-sm transition-all">
        {loading ? <Loader2 size={14} className="animate-spin" /> : <><Send size={14} /> Post Discussion</>}
      </button>
    </form>
  );
}

/* ── Main component ── */
interface KnowledgeHubProps {
  userId: string | null;
  userEmail: string;
}

export default function KnowledgeHub({ userId, userEmail }: KnowledgeHubProps) {
  const [activeTab, setActiveTab] = useState('regulations');
  const [resources, setResources] = useState<KnowledgeResource[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [allNews, setAllNews] = useState<NewsItem[]>([]);
  const [forumPosts, setForumPosts] = useState<ForumPost[]>([]);
  const [webinars, setWebinars] = useState<WebinarRecording[]>([]);
  const [loading, setLoading] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  const [comments, setComments] = useState<Record<string, any[]>>({});
  const [newComment, setNewComment] = useState<Record<string, string>>({});
  const sectionRef = useRef<HTMLDivElement>(null);

  const tabCfg = TABS.find(t => t.key === activeTab)!;
  const isBlogTab = activeTab in BLOG_CAT;
  const isKbTab = !isBlogTab && activeTab in KB_CAT;

  /* ── Scroll reveal observer ── */
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { (e.target as HTMLElement).classList.add('visible'); } });
    }, { threshold: 0.1 });
    const el = sectionRef.current;
    if (el) el.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });

  /* ── Fetch news ticker always ── */
  useEffect(() => {
    supabase.from('news_announcements').select('id,title,summary,category,source_url,thumbnail_url,published_at').eq('is_published', true).order('published_at', { ascending: false }).limit(10)
      .then(({ data }) => setAllNews(data || []));
  }, []);

  const fetchForTab = async (tab: string) => {
    setLoading(true);
    setCategoryFilter('All');
    setSearchQuery('');
    try {
      if (tab === 'forum') {
        const { data } = await supabase.from('forum_posts').select('*').order('created_at', { ascending: false });
        setForumPosts(data || []);
      } else if (tab === 'webinars') {
        const { data } = await supabase.from('webinar_recordings').select('*').eq('is_published', true).order('event_date', { ascending: false });
        setWebinars(data || []);
      } else if (tab === 'news') {
        setNews(allNews);
      } else if (tab in BLOG_CAT) {
        const q = supabase.from('blogs').select('*').eq('is_published', true).order('published_at', { ascending: false });
        const cat = BLOG_CAT[tab];
        const { data } = cat ? await q.eq('category', cat) : await q;
        setBlogs(data || []);
      } else if (tab in KB_CAT) {
        const cat = KB_CAT[tab];
        const { data } = await supabase.from('knowledge_resources').select('*').eq('is_published', true).eq('category', cat).order('published_at', { ascending: false });
        setResources(data || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'news' && allNews.length > 0) { setNews(allNews); setLoading(false); }
    else { fetchForTab(activeTab); }
  }, [activeTab, allNews]);

  const fetchComments = async (postId: string) => {
    const { data } = await supabase.from('forum_comments').select('*').eq('post_id', postId).order('created_at', { ascending: true });
    setComments(prev => ({ ...prev, [postId]: data || [] }));
  };

  const submitComment = async (postId: string) => {
    if (!userId || !newComment[postId]?.trim()) return;
    await supabase.from('forum_comments').insert([{ post_id: postId, author_id: userId, author_name: userEmail.split('@')[0] || 'User', content: newComment[postId] }]);
    setNewComment(prev => ({ ...prev, [postId]: '' }));
    fetchComments(postId);
  };

  /* ── Filter + search helpers ── */
  const applyFilters = <T extends { category?: string; title?: string }>(items: T[]): T[] => {
    let out = items;
    if (categoryFilter !== 'All') out = out.filter(i => i.category === categoryFilter);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      out = out.filter(i => (i.title || '').toLowerCase().includes(q));
    }
    return out;
  };

  const uniqueCategories = (items: { category?: string }[]) =>
    [...new Set(items.map(i => i.category).filter(Boolean))] as string[];

  const fmt = (d: string) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const filteredResources = applyFilters(resources);
  const filteredBlogs = applyFilters(blogs);
  const filteredNews = applyFilters(news);

  const featuredResource = filteredResources[0];
  const featuredBlog = filteredBlogs[0];

  return (
    <section id="knowledge" ref={sectionRef} className="relative py-24 bg-[#020810] overflow-hidden">
      <style>{`
        @keyframes ticker { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      `}</style>

      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px section-divider" />
        <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
        <div className="absolute top-40 right-0 w-[500px] h-[500px] rounded-full anim-orb opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.06) 0%, transparent 70%)' }} />
        <div className="absolute bottom-40 left-0 w-[400px] h-[400px] rounded-full anim-orb opacity-20"
          style={{ animationDelay: '-7s', background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header ── */}
        <div className="text-center mb-12 reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0ea5e9]/20 bg-[#0ea5e9]/5 text-[#7dd3fc] text-xs font-semibold uppercase tracking-wider mb-4">
            <Zap size={11} /> Knowledge Center
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Knowledge Hub</h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Regulations, insights, AI trends, ERP resources, and community discussions — curated for e-invoice professionals.
          </p>
        </div>

        {/* ── News ticker ── */}
        <NewsTicker items={allNews} />

        {/* ── Tab navigation ── */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-250 border"
              style={activeTab === tab.key
                ? { backgroundColor: tab.color, borderColor: tab.color, color: '#fff', boxShadow: `0 0 18px ${tab.color}50`, transform: 'translateY(-1px)' }
                : { backgroundColor: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.55)' }
              }
            >
              <tab.icon size={13} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── Search + filter bar ── */}
        {activeTab !== 'forum' && activeTab !== 'webinars' && (
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search articles, guides, news..."
                className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none text-sm transition-all"
                style={{ '--tw-ring-color': tabCfg.color } as any}
                onFocus={e => (e.currentTarget as HTMLElement).style.borderColor = `${tabCfg.color}50`}
                onBlur={e => (e.currentTarget as HTMLElement).style.borderColor = ''}
              />
            </div>
          </div>
        )}

        {/* ── Content area ── */}
        <div className="min-h-[500px]">
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {/* ── Knowledge Resources (regulations, insights etc.) ── */}
          {!loading && isKbTab && (
            <div>
              {filteredResources.length === 0 ? (
                <EmptyState icon={BookOpen} msg="No content yet. Check back soon." />
              ) : (
                <>
                  <CategoryFilter
                    categories={uniqueCategories(resources)}
                    active={categoryFilter}
                    onChange={setCategoryFilter}
                    color={tabCfg.color}
                  />
                  {featuredResource && categoryFilter === 'All' && (
                    <FeaturedArticle item={featuredResource} color={tabCfg.color} />
                  )}
                  <TrendingTopics color={tabCfg.color} />
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {(categoryFilter === 'All' ? filteredResources.slice(1) : filteredResources).map((r, i) => (
                      <ArticleCard key={r.id} item={r} color={tabCfg.color} idx={i} />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* ── Blog Articles ── */}
          {!loading && isBlogTab && (
            <div>
              {filteredBlogs.length === 0 ? (
                <EmptyState icon={Lightbulb} msg="No articles published yet." />
              ) : (
                <>
                  <CategoryFilter
                    categories={uniqueCategories(blogs)}
                    active={categoryFilter}
                    onChange={setCategoryFilter}
                    color={tabCfg.color}
                  />
                  {featuredBlog && categoryFilter === 'All' && (
                    <FeaturedArticle item={featuredBlog} color={tabCfg.color} />
                  )}
                  <TrendingTopics color={tabCfg.color} />
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {(categoryFilter === 'All' ? filteredBlogs.slice(1) : filteredBlogs).map((b, i) => (
                      <ArticleCard key={b.id} item={b} color={tabCfg.color} idx={i} />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* ── News & Announcements ── */}
          {!loading && activeTab === 'news' && (
            <div>
              {filteredNews.length === 0 ? (
                <EmptyState icon={Bell} msg="No announcements yet." />
              ) : (
                <>
                  <CategoryFilter
                    categories={uniqueCategories(news)}
                    active={categoryFilter}
                    onChange={setCategoryFilter}
                    color={tabCfg.color}
                  />
                  {/* Featured news */}
                  {filteredNews[0] && categoryFilter === 'All' && (
                    <div className="glass-card rounded-2xl p-7 mb-6 border border-[#f472b6]/20 hover:border-[#f472b6]/40 transition-all duration-300 cursor-pointer group">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#f472b6]/15 text-[#f472b6] border border-[#f472b6]/30">{filteredNews[0].category}</span>
                        <span className="flex items-center gap-1 text-white/30 text-xs"><Clock size={10} />{filteredNews[0].published_at && fmt(filteredNews[0].published_at)}</span>
                        <span className="flex items-center gap-1 text-xs font-bold text-[#f472b6] bg-[#f472b6]/10 px-2 py-0.5 rounded-full"><Flame size={9} className="animate-pulse" /> Latest</span>
                      </div>
                      <h3 className="text-xl font-black text-white mb-2 group-hover:text-[#f472b6] transition-colors">{filteredNews[0].title}</h3>
                      <p className="text-white/55 text-sm leading-relaxed">{filteredNews[0].summary}</p>
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(categoryFilter === 'All' ? filteredNews.slice(1) : filteredNews).map((n, i) => (
                      <NewsCard key={n.id} item={n} idx={i} />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* ── Webinar Recordings ── */}
          {!loading && activeTab === 'webinars' && (
            <div>
              {webinars.length === 0 ? (
                <EmptyState icon={Video} msg="No webinar recordings yet." />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {webinars.map((w, i) => (
                    <div key={w.id} className="group glass-card rounded-2xl overflow-hidden hover:border-[#ec4899]/30 transition-all duration-300 hover:-translate-y-1 reveal" style={{ animationDelay: `${i * 0.07}s` }}>
                      <div className="aspect-video bg-gradient-to-br from-[#ec4899]/15 to-[#c026d3]/5 flex items-center justify-center overflow-hidden">
                        {w.thumbnail_url ? <img src={w.thumbnail_url} alt={w.title} className="w-full h-full object-cover" /> : <Video size={32} className="text-[#ec4899]/40" />}
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className="text-white/40 text-xs flex items-center gap-1"><Clock size={10} />{w.event_date && fmt(w.event_date)}</span>
                          {w.duration_minutes > 0 && <span className="text-xs bg-white/8 text-white/40 px-2 py-0.5 rounded-full">{w.duration_minutes}m</span>}
                        </div>
                        <h3 className="text-white font-bold mb-1 group-hover:text-[#ec4899] transition-colors text-sm">{w.title}</h3>
                        {w.presenter && <p className="text-white/40 text-xs mb-2">By {w.presenter}</p>}
                        <p className="text-white/45 text-xs line-clamp-2">{w.description}</p>
                        {w.video_url && <a href={w.video_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-3 text-[#ec4899] text-xs font-medium hover:underline">Watch Recording <ExternalLink size={9} /></a>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── Discussion Forum ── */}
          {!loading && activeTab === 'forum' && (
            <div className="max-w-4xl mx-auto">
              <ForumForm onPost={() => fetchForTab('forum')} userId={userId} userName={userEmail.split('@')[0]} />
              {forumPosts.length === 0 ? (
                <EmptyState icon={MessageSquare} msg="No discussions yet. Start the first one!" />
              ) : (
                <div className="space-y-3">
                  {forumPosts.map(post => (
                    <div key={post.id} className="glass-card rounded-2xl overflow-hidden transition-all duration-200 hover:border-[#fbbf24]/25">
                      <button onClick={() => { if (expandedPost === post.id) { setExpandedPost(null); } else { setExpandedPost(post.id); fetchComments(post.id); } }}
                        className="w-full text-left p-5 hover:bg-white/2 transition-colors">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <div className="w-7 h-7 rounded-full bg-[#fbbf24]/20 border border-[#fbbf24]/30 flex items-center justify-center">
                                <User size={12} className="text-[#fbbf24]" />
                              </div>
                              <span className="text-white/60 text-xs font-medium">{post.author_name}</span>
                              <span className="text-white/30 text-xs flex items-center gap-1"><Clock size={9} />{fmt(post.created_at)}</span>
                              <span className="text-xs font-bold text-[#fbbf24] bg-[#fbbf24]/10 px-2 py-0.5 rounded-full">{post.category}</span>
                              {post.views_count > 0 && <span className="text-white/25 text-xs flex items-center gap-1"><Eye size={9} />{post.views_count}</span>}
                            </div>
                            <h3 className="text-white font-semibold text-sm">{post.title}</h3>
                            <p className="text-white/45 text-xs mt-1 line-clamp-2">{post.content}</p>
                          </div>
                          <ChevronRight size={15} className={`text-white/30 shrink-0 mt-1 transition-transform duration-200 ${expandedPost === post.id ? 'rotate-90' : ''}`} />
                        </div>
                      </button>
                      {expandedPost === post.id && (
                        <div className="border-t border-white/8 p-5 space-y-4">
                          <div className="p-4 rounded-xl bg-white/3"><p className="text-white/70 text-sm leading-relaxed">{post.content}</p></div>
                          <div className="space-y-3">
                            {(comments[post.id] || []).map(c => (
                              <div key={c.id} className="flex gap-3">
                                <div className="w-6 h-6 rounded-full bg-white/10 border border-white/10 flex items-center justify-center shrink-0 mt-0.5"><User size={10} className="text-white/40" /></div>
                                <div><div className="flex items-center gap-2 mb-1"><span className="text-white/60 text-xs font-medium">{c.author_name}</span><span className="text-white/25 text-xs">{fmt(c.created_at)}</span></div><p className="text-white/65 text-sm">{c.content}</p></div>
                              </div>
                            ))}
                          </div>
                          {userId && (
                            <div className="flex gap-2">
                              <input value={newComment[post.id] || ''} onChange={e => setNewComment(prev => ({ ...prev, [post.id]: e.target.value }))} placeholder="Add a reply..." onKeyDown={e => e.key === 'Enter' && submitComment(post.id)}
                                className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-[#fbbf24]/50 text-sm transition-all" />
                              <button onClick={() => submitComment(post.id)} className="px-4 py-2 bg-[#f59e0b] hover:bg-[#d97706] text-white rounded-lg text-sm font-semibold transition-colors">Reply</button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── Stats bar ── */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 reveal">
          {[
            { label: 'Articles & Guides', value: '50+', icon: BookOpen, color: '#0ea5e9' },
            { label: 'Countries Covered', value: '12+', icon: Globe, color: '#34d399' },
            { label: 'Community Members', value: '500+', icon: User, color: '#f59e0b' },
            { label: 'Webinar Hours', value: '100+', icon: Video, color: '#ec4899' },
          ].map((s, i) => (
            <div key={s.label} className="glass-card rounded-2xl p-5 text-center hover:-translate-y-1 transition-all duration-300 reveal" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: `${s.color}18`, border: `1px solid ${s.color}30` }}>
                <s.icon size={18} style={{ color: s.color }} />
              </div>
              <div className="text-2xl font-black text-white mb-0.5" style={{ color: s.color }}>{s.value}</div>
              <div className="text-white/40 text-xs">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EmptyState({ icon: Icon, msg }: { icon: React.ElementType; msg: string }) {
  return (
    <div className="text-center py-20">
      <Icon size={40} className="text-white/15 mx-auto mb-4" />
      <p className="text-white/35 text-sm">{msg}</p>
    </div>
  );
}
