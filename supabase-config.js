// ضع رابط المشروع والمفتاح العام (anon key) من لوحة تحكم Supabase
const SUPABASE_URL = 'https://dwppctmubawsrvfsfmkp.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR3cHBjdG11YmF3c3J2ZnNmbWtwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3NDk4MjMsImV4cCI6MjExMjMyNTgyM30.h2QKCQ4PP_WFWHAJlAAtlg44QyLMDGFUS4MovzH9LPE';

let sbClient = null;
if (window.supabase && SUPABASE_URL !== 'YOUR_SUPABASE_URL') {
  sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

// معرف فريد للجهاز لحفظ التقدم تلقائياً
function getDeviceId() {
  let id = localStorage.getItem('ds_device_id');
  if (!id) {
    id = (crypto.randomUUID ? crypto.randomUUID() : 'dev_' + Math.random().toString(36).slice(2) + Date.now());
    localStorage.setItem('ds_device_id', id);
  }
  return id;
}

// مزامنة التقدم مع Supabase في الخلفية
async function syncProgressToSupabase(prog) {
  if (!sbClient || !prog) return;
  try {
    const stars = Array.isArray(prog.s) ? prog.s.reduce((a, b) => a + (b || 0), 0) : 0;
    const coins = prog.c || 0;
    const name = prog.nm || 'لاعب';
    await sbClient.from('players').upsert({
      device_id: getDeviceId(),
      name,
      stars,
      coins,
      progress: prog,
      updated_at: new Date().toISOString()
    }, { onConflict: 'device_id' });
  } catch (e) {
    console.warn('Supabase sync skipped:', e.message);
  }
}

// جلب أعلى 20 لاعب في لوحة المتصدرين
async function fetchSupabaseLeaderboard() {
  if (!sbClient) return null;
  try {
    const { data, error } = await sbClient
      .from('players')
      .select('device_id, name, stars')
      .order('stars', { ascending: false })
      .limit(20);
    if (error) throw error;
    return data;
  } catch (e) {
    console.warn('Supabase leaderboard error:', e.message);
    return null;
  }
}

window.DS_BACKEND = {
  syncProgress: syncProgressToSupabase,
  fetchLeaderboard: fetchSupabaseLeaderboard,
  getDeviceId
};
