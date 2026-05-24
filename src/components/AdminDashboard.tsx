import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import {
  Users, FileText, Network, MessageSquare, HelpCircle, BookOpen, Video,
  Loader2, RefreshCw, Plus, Pencil, Trash2, X, Check, Newspaper, Bell,
} from 'lucide-react';

type Tab = 'contacts' | 'leads' | 'blogs' | 'news' | 'faqs' | 'resources' | 'webinars' | 'forum';

const TABS: { key: Tab; label: string; icon: React.ComponentType<any> }[] = [
  { key: 'contacts', label: 'Contacts', icon: Users },
  { key: 'leads', label: 'Partner Leads', icon: Network },
  { key: 'blogs', label: 'Blogs', icon: Newspaper },
  { key: 'news', label: 'News', icon: Bell },
  { key: 'faqs', label: 'FAQs', icon: HelpCircle },
  { key: 'resources', label: 'Knowledge', icon: BookOpen },
  { key: 'webinars', label: 'Webinars', icon: Video },
  { key: 'forum', label: 'Forum', icon: MessageSquare },
];

const STATUS_COLORS: Record<string, string> = {
  new: 'bg-blue-500/10 text-blue-400',
  pending: 'bg-yellow-500/10 text-yellow-400',
  in_progress: 'bg-cyan-500/10 text-cyan-400',
  confirmed: 'bg-green-500/10 text-green-400',
  resolved: 'bg-green-500/10 text-green-400',
  won: 'bg-green-500/10 text-green-400',
  rejected: 'bg-red-500/10 text-red-400',
  closed: 'bg-gray-500/10 text-gray-400',
  lost: 'bg-red-500/10 text-red-400',
};

const TABLE_MAP: Record<Tab, string> = {
  contacts: 'contact_submissions',
  leads: 'channel_partner_leads',
  blogs: 'blogs',
  news: 'news_announcements',
  faqs: 'faqs',
  resources: 'knowledge_resources',
  webinars: 'webinar_recordings',
  forum: 'forum_posts',
};

const COLS: Record<Tab, string[]> = {
  contacts: ['full_name', 'company_name', 'email', 'user_type', 'country', 'status', 'created_at'],
  leads: ['lead_company_name', 'contact_person', 'email', 'lead_type', 'trade_license_number', 'status', 'created_at'],
  blogs: ['title', 'category', 'author_name', 'is_published', 'published_at'],
  news: ['title', 'category', 'is_published', 'published_at'],
  faqs: ['question', 'category', 'sort_order', 'is_published'],
  resources: ['title', 'category', 'is_published', 'published_at'],
  webinars: ['title', 'presenter', 'event_date', 'duration_minutes', 'is_published'],
  forum: ['title', 'author_name', 'category', 'views_count', 'is_pinned', 'created_at'],
};

/* blank templates for create forms */
const BLANK: Record<string, any> = {
  blogs: { title: '', slug: '', excerpt: '', content: '', category: 'E-Invoice Insights', author_name: 'SCAISYS Team', thumbnail_url: '', tags: '', is_published: false },
  news: { title: '', summary: '', content: '', category: 'Company News', source_url: '', thumbnail_url: '', is_published: false },
  faqs: { question: '', answer: '', category: 'General', sort_order: 0, is_published: true },
  resources: { title: '', description: '', content: '', category: 'regulation', url: '', thumbnail_url: '', is_published: false },
  webinars: { title: '', description: '', presenter: '', video_url: '', thumbnail_url: '', duration_minutes: 0, event_date: '', is_published: false },
};

const CRUDABLE: Tab[] = ['blogs', 'news', 'faqs', 'resources', 'webinars'];

/* ── Modal form for create/edit ── */
function RecordModal({
  tab, record, onClose, onSave,
}: {
  tab: Tab; record: any | null; onClose: () => void; onSave: () => void;
}) {
  const isNew = !record?.id;
  const initial = isNew ? (BLANK[tab] || {}) : { ...record };
  const [form, setForm] = useState<any>(initial);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');

  const set = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }));

  const handleSave = async () => {
    setSaving(true);
    setErr('');
    try {
      const table = TABLE_MAP[tab];
      const payload: any = { ...form };
      if (tab === 'blogs' && typeof payload.tags === 'string') {
        payload.tags = payload.tags.split(',').map((t: string) => t.trim()).filter(Boolean);
      }
      if (payload.is_published && !payload.published_at) {
        payload.published_at = new Date().toISOString();
      }
      if (tab === 'blogs' && !payload.slug && payload.title) {
        payload.slug = payload.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      }
      delete payload.id;
      delete payload.created_at;
      delete payload.updated_at;
      delete payload.created_by;

      let qErr;
      if (isNew) {
        ({ error: qErr } = await supabase.from(table).insert([payload]));
      } else {
        ({ error: qErr } = await supabase.from(table).update(payload).eq('id', record.id));
      }
      if (qErr) throw qErr;
      onSave();
      onClose();
    } catch (e: any) {
      setErr(e.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const field = (key: string, label: string, type = 'text', rows?: number) => (
    <div key={key}>
      <label className="block text-white/60 text-xs font-medium mb-1">{label}</label>
      {rows ? (
        <textarea
          value={form[key] ?? ''}
          onChange={e => set(key, e.target.value)}
          rows={rows}
          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-[#0ea5e9]/50 resize-none transition-all"
        />
      ) : type === 'checkbox' ? (
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={!!form[key]} onChange={e => set(key, e.target.checked)}
            className="w-4 h-4 accent-[#0ea5e9]" />
          <span className="text-white/70 text-sm">Enabled</span>
        </label>
      ) : (
        <input
          type={type}
          value={form[key] ?? ''}
          onChange={e => set(key, type === 'number' ? Number(e.target.value) : e.target.value)}
          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-[#0ea5e9]/50 transition-all"
        />
      )}
    </div>
  );

  const FIELDS: Record<string, [string, string, string?, number?][]> = {
    blogs: [
      ['title', 'Title'], ['slug', 'Slug (auto-generated if blank)'], ['excerpt', 'Excerpt', 'text', 2],
      ['content', 'Content (Markdown)', 'text', 5], ['category', 'Category'],
      ['author_name', 'Author Name'], ['thumbnail_url', 'Thumbnail URL'], ['tags', 'Tags (comma separated)'],
      ['is_published', 'Published', 'checkbox'],
    ],
    news: [
      ['title', 'Title'], ['summary', 'Summary', 'text', 2], ['content', 'Full Content', 'text', 4],
      ['category', 'Category'], ['source_url', 'Source URL'], ['thumbnail_url', 'Thumbnail URL'],
      ['is_published', 'Published', 'checkbox'],
    ],
    faqs: [
      ['question', 'Question', 'text', 2], ['answer', 'Answer', 'text', 4],
      ['category', 'Category'], ['sort_order', 'Sort Order', 'number'],
      ['is_published', 'Published', 'checkbox'],
    ],
    resources: [
      ['title', 'Title'], ['description', 'Description', 'text', 2], ['content', 'Content', 'text', 4],
      ['category', 'Category'], ['url', 'External URL'], ['thumbnail_url', 'Thumbnail URL'],
      ['is_published', 'Published', 'checkbox'],
    ],
    webinars: [
      ['title', 'Title'], ['description', 'Description', 'text', 2], ['presenter', 'Presenter'],
      ['video_url', 'Video URL'], ['thumbnail_url', 'Thumbnail URL'],
      ['duration_minutes', 'Duration (minutes)', 'number'], ['event_date', 'Event Date', 'date'],
      ['is_published', 'Published', 'checkbox'],
    ],
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-[#040d1a] border border-white/10 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 flex items-center justify-between px-6 py-4 border-b border-white/8 bg-[#040d1a] z-10">
          <h3 className="text-white font-bold">{isNew ? 'Create' : 'Edit'} {tab.charAt(0).toUpperCase() + tab.slice(1)}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-white/50 hover:text-white transition-all">
            <X size={16} />
          </button>
        </div>
        <div className="p-6 space-y-4">
          {(FIELDS[tab] || []).map(([k, l, t, r]) => field(k, l, t as string, r as number | undefined))}
          {err && <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2">{err}</p>}
          <div className="flex gap-3 pt-2">
            <button onClick={handleSave} disabled={saving}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#0ea5e9] hover:bg-[#0284c7] disabled:opacity-60 text-white font-semibold rounded-xl text-sm transition-all">
              {saving ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
              {isNew ? 'Create' : 'Save Changes'}
            </button>
            <button onClick={onClose} className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white rounded-xl text-sm transition-all">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Confirm delete dialog ── */
function DeleteConfirm({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-[#040d1a] border border-red-500/20 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
        <h3 className="text-white font-bold mb-2">Delete Record?</h3>
        <p className="text-white/50 text-sm mb-5">This action cannot be undone.</p>
        <div className="flex gap-3">
          <button onClick={onConfirm} className="flex items-center gap-2 px-5 py-2.5 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl text-sm transition-all">
            <Trash2 size={14} /> Delete
          </button>
          <button onClick={onCancel} className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white rounded-xl text-sm transition-all">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

interface AdminDashboardProps {
  userEmail: string;
}

export default function AdminDashboard({ userEmail }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('contacts');
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [editRecord, setEditRecord] = useState<any | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const canCRUD = CRUDABLE.includes(activeTab);

  const fetchData = async (tab: Tab) => {
    setLoading(true);
    const { data: result } = await supabase
      .from(TABLE_MAP[tab])
      .select('*')
      .order('created_at', { ascending: false });
    setData(result || []);
    setLoading(false);
  };

  useEffect(() => { fetchData(activeTab); }, [activeTab]);

  const handleDelete = async () => {
    if (!deleteId) return;
    await supabase.from(TABLE_MAP[activeTab]).delete().eq('id', deleteId);
    setDeleteId(null);
    fetchData(activeTab);
  };

  const renderCell = (value: any): string => {
    if (value === null || value === undefined) return '-';
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    if (typeof value === 'string' && value.length > 55) return value.substring(0, 55) + '…';
    if (Array.isArray(value)) return value.join(', ');
    return String(value);
  };

  const cols = COLS[activeTab];

  return (
    <div className="min-h-screen bg-[#020810] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold rounded">ADMIN</span>
              <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
            </div>
            <p className="text-white/50 text-sm">{userEmail}</p>
          </div>
          <div className="flex items-center gap-2">
            {canCRUD && (
              <button
                onClick={() => setShowCreate(true)}
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0ea5e9] hover:bg-[#0284c7] rounded-xl transition-all"
              >
                <Plus size={14} /> New {activeTab.charAt(0).toUpperCase() + activeTab.slice(1, -1)}
              </button>
            )}
            <button onClick={() => fetchData(activeTab)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-white/60 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all">
              <RefreshCw size={14} /> Refresh
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.key ? 'bg-[#0ea5e9] text-white' : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              <tab.icon size={14} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Data Table */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="text-[#0ea5e9] animate-spin" />
          </div>
        ) : (
          <div className="rounded-2xl bg-white/3 border border-white/8 overflow-hidden">
            <div className="p-4 border-b border-white/8">
              <h2 className="text-white font-semibold text-sm">{data.length} records</h2>
            </div>
            {data.length === 0 ? (
              <div className="text-center py-12">
                <FileText size={32} className="text-white/20 mx-auto mb-3" />
                <p className="text-white/40 text-sm">No records found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/5">
                      {cols.map(col => (
                        <th key={col} className="text-left text-white/40 text-xs font-medium px-4 py-3 whitespace-nowrap">
                          {col.replace(/_/g, ' ').toUpperCase()}
                        </th>
                      ))}
                      {canCRUD && <th className="text-left text-white/40 text-xs font-medium px-4 py-3">ACTIONS</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((row) => (
                      <tr key={row.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                        {cols.map(col => (
                          <td key={col} className="px-4 py-3 text-white/70 text-xs whitespace-nowrap">
                            {col === 'status' ? (
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[row[col]] || 'bg-white/10 text-white/50'}`}>
                                {row[col]}
                              </span>
                            ) : col === 'is_published' ? (
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${row[col] ? 'bg-green-500/10 text-green-400' : 'bg-white/8 text-white/40'}`}>
                                {row[col] ? 'Published' : 'Draft'}
                              </span>
                            ) : col === 'created_at' || col === 'published_at' || col === 'event_date' ? (
                              row[col] ? new Date(row[col]).toLocaleDateString() : '-'
                            ) : (
                              renderCell(row[col])
                            )}
                          </td>
                        ))}
                        {canCRUD && (
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => setEditRecord(row)}
                                className="p-1.5 rounded-lg text-white/40 hover:text-[#0ea5e9] hover:bg-[#0ea5e9]/10 transition-all"
                                title="Edit"
                              >
                                <Pencil size={13} />
                              </button>
                              <button
                                onClick={() => setDeleteId(row.id)}
                                className="p-1.5 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all"
                                title="Delete"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Create modal */}
      {showCreate && canCRUD && (
        <RecordModal tab={activeTab} record={null} onClose={() => setShowCreate(false)} onSave={() => fetchData(activeTab)} />
      )}

      {/* Edit modal */}
      {editRecord && canCRUD && (
        <RecordModal tab={activeTab} record={editRecord} onClose={() => setEditRecord(null)} onSave={() => fetchData(activeTab)} />
      )}

      {/* Delete confirm */}
      {deleteId && (
        <DeleteConfirm onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
      )}
    </div>
  );
}
