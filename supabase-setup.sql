-- 1. إنشاء جدول اللاعبين لحفظ التقدم ولوحة المتصدرين
create table if not exists public.players (
  id uuid primary key default gen_random_uuid(),
  device_id text unique not null,
  name text not null default 'لاعب',
  stars integer not null default 0,
  coins integer not null default 0,
  progress jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2. تفعيل الحماية (Row Level Security)
alter table public.players enable row level security;

-- السماح للجميع بقراءة لوحة المتصدرين
create policy "Allow public read leaderboard"
  on public.players for select
  using (true);

-- السماح بإضافة وتحديث بيانات اللاعب
create policy "Allow insert player"
  on public.players for insert
  with check (true);

create policy "Allow update player"
  on public.players for update
  using (true);
