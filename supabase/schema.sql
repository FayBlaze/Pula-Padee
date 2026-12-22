create table if not exists public.rice_varieties (
  id text primary key,
  name text not null unique,
  description text not null,
  duration_days integer not null check (duration_days > 0)
);

create table if not exists public.activity_templates (
  id text primary key,
  variety_id text not null references public.rice_varieties(id) on delete cascade,
  phase text not null check (phase in ('vegetative', 'generative', 'harvest')),
  sort_order integer not null,
  title text not null,
  description text not null,
  days_after_planting integer not null check (days_after_planting >= 0),
  unique (variety_id, sort_order)
);

create table if not exists public.plans (
  id uuid primary key default gen_random_uuid(),
  owner_id text not null,
  name text not null check (length(trim(name)) > 0),
  variety_id text not null references public.rice_varieties(id),
  planting_date date not null,
  estimated_harvest_date date not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create unique index if not exists plans_one_active_per_owner
  on public.plans (owner_id)
  where is_active;

create table if not exists public.plan_activities (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.plans(id) on delete cascade,
  template_id text references public.activity_templates(id),
  phase text not null check (phase in ('vegetative', 'generative', 'harvest', 'custom')),
  sort_order integer not null default 0,
  title text not null check (length(trim(title)) > 0),
  description text not null default '',
  notes text not null default '',
  scheduled_date date not null,
  is_seeded boolean not null default false,
  is_completed boolean not null default false,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (plan_id, template_id),
  check ((is_seeded and template_id is not null) or (not is_seeded and template_id is null)),
  check (is_completed = (completed_at is not null))
);

create or replace function public.prevent_seeded_plan_activity_edits()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if old.is_seeded and (
    new.title is distinct from old.title
    or new.description is distinct from old.description
    or new.notes is distinct from old.notes
    or new.scheduled_date is distinct from old.scheduled_date
  ) then
    raise exception 'Aktivitas bawaan plan tidak dapat diedit.'
      using errcode = '42501';
  end if;

  return new;
end;
$$;

drop trigger if exists prevent_seeded_plan_activity_edits
  on public.plan_activities;
create trigger prevent_seeded_plan_activity_edits
  before update of title, description, notes, scheduled_date
  on public.plan_activities
  for each row
  execute function public.prevent_seeded_plan_activity_edits();

insert into public.rice_varieties (id, name, description, duration_days)
values
  ('inpari_32_hdb', 'Inpari 32 HDB', 'Tahan terhadap penyakit Hawar Daun Bakteri (HDB) ras III, umur tanaman sekitar 120 hari, potensi hasil tinggi.', 120),
  ('ciherang', 'Ciherang', 'Varietas favorit petani dengan tekstur nasi pulen, umur tanaman sekitar 116–125 hari, agak tahan wereng coklat biotipe 2 dan 3.', 122)
on conflict (id) do update set
  name = excluded.name,
  description = excluded.description,
  duration_days = excluded.duration_days;

insert into public.activity_templates (
  id, variety_id, phase, sort_order, title, description, days_after_planting
)
values
  ('inpari_veg_01', 'inpari_32_hdb', 'vegetative', 1, 'Penanaman Bibit (Tanam Pindah)', 'Penanaman bibit umur 18–21 hari dengan sistem tanam jajar legowo 2:1, 2–3 bibit per lubang tanam.', 0),
  ('inpari_veg_02', 'inpari_32_hdb', 'vegetative', 2, 'Pengaturan Air Awal', 'Menjaga kondisi air macak-macak (tinggi 1–2 cm) agar bibit cepat beradaptasi dan tidak terendam.', 3),
  ('inpari_veg_03', 'inpari_32_hdb', 'vegetative', 3, 'Penyulaman Bibit', 'Mengganti bibit yang mati, layu, atau terserang keong mas menggunakan bibit cadangan dari varietas yang sama.', 7),
  ('inpari_veg_04', 'inpari_32_hdb', 'vegetative', 4, 'Pemupukan Dasar (Susulan I)', 'Aplikasi pupuk Urea (100 kg/ha) dan NPK Phonska (150 kg/ha) secara merata untuk merangsang pertumbuhan akar dan anakan.', 10),
  ('inpari_veg_05', 'inpari_32_hdb', 'vegetative', 5, 'Penyemprotan Herbisida Pratumbuh / Penyiangan I', 'Pengendalian gulma awal menggunakan landak/gasrok atau herbisida selektif agar tidak mengganggu anakan muda.', 14),
  ('inpari_veg_06', 'inpari_32_hdb', 'vegetative', 6, 'Pengamatan & Penyemprotan Hama I', 'Monitoring hama penggerek batang dan wereng; aplikasi insektisida nabati/kimia sesuai ambang batas pengendalian.', 21),
  ('inpari_veg_07', 'inpari_32_hdb', 'vegetative', 7, 'Pemupukan Susulan II', 'Pemberian pupuk Urea (75 kg/ha) dan NPK (100 kg/ha) untuk memaksimalkan jumlah anakan produktif.', 25),
  ('inpari_veg_08', 'inpari_32_hdb', 'vegetative', 8, 'Penyiangan II', 'Pembersihan gulma secara manual di sela-sela barisan tanaman sekaligus menggemburkan permukaan tanah.', 30),
  ('inpari_veg_09', 'inpari_32_hdb', 'vegetative', 9, 'Pengairan Berselang (Intermittent)', 'Mengeringkan lahan hingga tanah retak rambut selama 3–4 hari lalu diairi kembali untuk memperkuat perakaran.', 35),
  ('inpari_veg_10', 'inpari_32_hdb', 'vegetative', 10, 'Penyemprotan Pupuk Daun & ZPT', 'Aplikasi pupuk mikro dan Zat Pengatur Tumbuh (ZPT) untuk menjaga kehijauan daun dan persiapan masuk fase primordia.', 42),
  ('inpari_veg_11', 'inpari_32_hdb', 'vegetative', 11, 'Pengendalian Penyakit (Preventif)', 'Penyemprotan fungisida/bakterisida preventif untuk mengantisipasi bercak daun di akhir fase vegetatif.', 50),
  ('inpari_gen_01', 'inpari_32_hdb', 'generative', 12, 'Pemupukan Susulan III (Primordia)', 'Aplikasi pupuk KCl (50 kg/ha) dan Urea (50 kg/ha) saat fase primordia untuk mendukung pembentukan malai.', 56),
  ('inpari_gen_02', 'inpari_32_hdb', 'generative', 13, 'Penggenangan Air Fase Bunting', 'Menaikkan tinggi genangan air menjadi 3–5 cm secara stabil karena tanaman sangat sensitif terhadap kekeringan.', 62),
  ('inpari_gen_03', 'inpari_32_hdb', 'generative', 14, 'Penyemprotan Fungisida Fase Bunting', 'Aplikasi fungisida sistemik untuk mencegah penyakit blas leher (neck blast) dan hawar pelepah.', 68),
  ('inpari_gen_04', 'inpari_32_hdb', 'generative', 15, 'Pengamatan Pembungaan (Heading)', 'Pemantauan keluarnya malai (50%–80% berbunga); hindari penyemprotan pada jam 08.00–11.00 WIB saat penyerbukan berlangsung.', 75),
  ('inpari_gen_05', 'inpari_32_hdb', 'generative', 16, 'Penyemprotan Pupuk Buah / Kalium Cair', 'Aplikasi pupuk daun tinggi Kalium (K) dan Fosfor (P) pada sore hari untuk membantu pengisian bulir agar bernas.', 80),
  ('inpari_gen_06', 'inpari_32_hdb', 'generative', 17, 'Pengendalian Hama Walang Sangit', 'Penyemprotan insektisida kontak pada sore hari untuk mencegah walang sangit menghisap cairan bulir padi (fase masak susu).', 85),
  ('inpari_har_01', 'inpari_32_hdb', 'harvest', 18, 'Pemasangan Pengusir Burung', 'Pemasangan jaring, tali perak, atau orang-orangan sawah untuk melindungi bulir padi yang mulai menguning dari serangan burung pipit.', 92),
  ('inpari_har_02', 'inpari_32_hdb', 'harvest', 19, 'Pengeringan Lahan Total', 'Menghentikan pasokan air dan membuka saluran pembuangan agar tanah mengering dan pematangan gabah serempak.', 105),
  ('inpari_har_03', 'inpari_32_hdb', 'harvest', 20, 'Pengecekan Kematangan Fisiologis', 'Memastikan 90%–95% gabah pada malai sudah berwarna kuning jerami dan daun bendera mulai mengering.', 115),
  ('inpari_har_04', 'inpari_32_hdb', 'harvest', 21, 'Pemanenan Padi', 'Pemotongan batang padi menggunakan sabit bergerigi atau combine harvester pada pagi hingga siang hari saat cuaca cerah.', 118),
  ('inpari_har_05', 'inpari_32_hdb', 'harvest', 22, 'Perontokan & Pembersihan Gabah', 'Perontokan gabah menggunakan power thresher segera setelah panen untuk menekan kehilangan hasil (yield loss).', 118),
  ('inpari_har_06', 'inpari_32_hdb', 'harvest', 23, 'Pengeringan (Penjemuran) Gabah', 'Penjemuran gabah kering panen (GKP) hingga mencapai kadar air 14% (Gabah Kering Giling/GKG) untuk penyimpanan.', 120),

  ('ciherang_veg_01', 'ciherang', 'vegetative', 1, 'Penanaman Bibit (Tanam Pindah)', 'Penanaman bibit umur 20 hari dengan jarak tanam tegel 25 x 25 cm, sebanyak 2–3 batang per rumpun.', 0),
  ('ciherang_veg_02', 'ciherang', 'vegetative', 2, 'Pengendalian Keong Mas', 'Pemungutan manual keong mas dan telurnya serta pemasangan saringan di saluran masuk air (inlet).', 4),
  ('ciherang_veg_03', 'ciherang', 'vegetative', 3, 'Penyulaman Tanaman', 'Mengganti rumpun yang kosong atau rusak agar populasi tanaman seragam di seluruh petakan sawah.', 8),
  ('ciherang_veg_04', 'ciherang', 'vegetative', 4, 'Pemupukan Awal (Susulan I)', 'Penaburan pupuk Urea (100 kg/ha) dan SP-36 (100 kg/ha) untuk memacu pertumbuhan vegetatif awal.', 12),
  ('ciherang_veg_05', 'ciherang', 'vegetative', 5, 'Penyiangan Gulma I', 'Pembersihan gulma berdaun lebar dan rumput teki menggunakan alat gosrok untuk memperlancar aerasi tanah.', 16),
  ('ciherang_veg_06', 'ciherang', 'vegetative', 6, 'Penyemprotan Insektisida Preventif', 'Aplikasi insektisida berbahan aktif sesuai anjuran untuk mengendalikan hama putih palsu (pelipat daun) dan penggerek batang.', 22),
  ('ciherang_veg_07', 'ciherang', 'vegetative', 7, 'Pemupukan Susulan II', 'Aplikasi pupuk Urea (75 kg/ha) dan KCl (50 kg/ha) guna memperbanyak anakan dan memperkuat batang.', 28),
  ('ciherang_veg_08', 'ciherang', 'vegetative', 8, 'Penyiangan Gulma II', 'Pencabutan gulma secara manual di sekitar rumpun padi yang tidak terjangkau alat gosrok.', 34),
  ('ciherang_veg_09', 'ciherang', 'vegetative', 9, 'Pengaturan Air Macak-macak', 'Mengatur ketinggian air 2–3 cm dan membuang kelebihan air jika terjadi hujan deras agar anakan tidak busuk.', 40),
  ('ciherang_veg_10', 'ciherang', 'vegetative', 10, 'Penyemprotan Nutrisi Mikro', 'Aplikasi pupuk cair mengandung unsur Zinc (Zn) dan Magnesium (Mg) untuk mencegah klorosis pada daun.', 48),
  ('ciherang_gen_01', 'ciherang', 'generative', 11, 'Pemupukan Susulan III', 'Pemberian pupuk Urea (50 kg/ha) dan NPK (75 kg/ha) tepat saat memasuki fase inisiasi malai (bunting muda).', 58),
  ('ciherang_gen_02', 'ciherang', 'generative', 12, 'Penggenangan Air Stabil', 'Mempertahankan genangan air 4–5 cm selama masa bunting hingga pembungaan penuh untuk mencegah gabah hampa.', 65),
  ('ciherang_gen_03', 'ciherang', 'generative', 13, 'Penyemprotan Fungisida & Bakterisida', 'Pengendalian penyakit hawar daun bakteri (kresek) dan bercak coklat yang rentan menyerang varietas Ciherang saat lembab.', 72),
  ('ciherang_gen_04', 'ciherang', 'generative', 14, 'Pemantauan Fase Berbunga', 'Pemeriksaan keserempakan keluarnya malai dan monitoring populasi wereng batang coklat di pangkal batang.', 78),
  ('ciherang_gen_05', 'ciherang', 'generative', 15, 'Penyemprotan Pengisi Bulir', 'Aplikasi pupuk daun tinggi Kalium dan Boron untuk memaksimalkan bobot gabah pada fase masak susu.', 84),
  ('ciherang_gen_06', 'ciherang', 'generative', 16, 'Pengendalian Hama Pengisap Bulir', 'Penyemprotan insektisida pada sore hari untuk membasmi walang sangit dan kepik hijau.', 90),
  ('ciherang_har_01', 'ciherang', 'harvest', 17, 'Penjagaan Hama Burung', 'Pengawasan rutin pagi dan sore hari serta pemasangan bunyi-bunyian untuk menghalau burung pipit.', 96),
  ('ciherang_har_02', 'ciherang', 'harvest', 18, 'Pengeringan Petakan Sawah', 'Memutus aliran irigasi 10–14 hari sebelum panen agar permukaan sawah kering dan memudahkan proses panen.', 108),
  ('ciherang_har_03', 'ciherang', 'harvest', 19, 'Uji Kematangan Gabah', 'Pengambilan sampel bulir untuk memastikan tekstur sudah keras, berwarna kuning keemasan, dan siap panen.', 118),
  ('ciherang_har_04', 'ciherang', 'harvest', 20, 'Pemanenan Padi', 'Pemanenan serempak menggunakan sabit bergerigi atau mesin pemanen saat embun pagi sudah mengering.', 120),
  ('ciherang_har_05', 'ciherang', 'harvest', 21, 'Perontokan & Pengemasan Awal', 'Perontokan gabah di atas terpal menggunakan thresher, lalu dimasukkan ke dalam karung bersih.', 120),
  ('ciherang_har_06', 'ciherang', 'harvest', 22, 'Penjemuran & Pembersihan Akhir', 'Penjemuran gabah selama 2–3 hari di lantai jemur dan pembersihan gabah hampa menggunakan blower/tampi hingga kadar air ±14%.', 122)
on conflict (id) do update set
  variety_id = excluded.variety_id,
  phase = excluded.phase,
  sort_order = excluded.sort_order,
  title = excluded.title,
  description = excluded.description,
  days_after_planting = excluded.days_after_planting;

alter table public.rice_varieties enable row level security;
alter table public.activity_templates enable row level security;
alter table public.plans enable row level security;
alter table public.plan_activities enable row level security;

revoke all on public.rice_varieties, public.activity_templates, public.plans, public.plan_activities
  from public, anon, authenticated;
grant select on public.rice_varieties, public.activity_templates to anon, authenticated;
grant select on public.plans, public.plan_activities to anon, authenticated;
grant delete on public.plans, public.plan_activities to anon, authenticated;
-- Firebase JWTs default to anon unless a server-side custom role claim is configured.
-- Limit client inserts/updates so users cannot mark custom activities as seeded.
grant insert (plan_id, phase, sort_order, title, description, notes, scheduled_date)
  on public.plan_activities to anon, authenticated;
grant update (is_completed, completed_at)
  on public.plan_activities to anon, authenticated;
grant update (title, description, notes, scheduled_date)
  on public.plan_activities to anon, authenticated;

drop policy if exists "Public can read rice varieties" on public.rice_varieties;
create policy "Public can read rice varieties"
  on public.rice_varieties for select to anon, authenticated using (true);

drop policy if exists "Public can read activity templates" on public.activity_templates;
create policy "Public can read activity templates"
  on public.activity_templates for select to anon, authenticated using (true);

-- Owner, issuer, and audience checks keep Firebase-backed rows private.
drop policy if exists "Firebase users can read their plans" on public.plans;
create policy "Firebase users can read their plans"
  on public.plans for select to anon, authenticated
  using (
    owner_id = (select auth.jwt()->>'sub')
    and (select auth.jwt()->>'iss') = 'https://securetoken.google.com/kopi-supabase'
    and (select auth.jwt()->>'aud') = 'kopi-supabase'
  );

drop policy if exists "Firebase users can create their plans" on public.plans;

drop policy if exists "Firebase users can update their plans" on public.plans;

drop policy if exists "Firebase users can delete their plans" on public.plans;
create policy "Firebase users can delete their plans"
  on public.plans for delete to anon, authenticated
  using (
    owner_id = (select auth.jwt()->>'sub')
    and (select auth.jwt()->>'iss') = 'https://securetoken.google.com/kopi-supabase'
    and (select auth.jwt()->>'aud') = 'kopi-supabase'
  );

drop policy if exists "Firebase users can read their plan activities" on public.plan_activities;
create policy "Firebase users can read their plan activities"
  on public.plan_activities for select to anon, authenticated
  using (
    exists (
      select 1
      from public.plans p
      where p.id = plan_activities.plan_id
        and p.owner_id = (select auth.jwt()->>'sub')
    )
    and (select auth.jwt()->>'iss') = 'https://securetoken.google.com/kopi-supabase'
    and (select auth.jwt()->>'aud') = 'kopi-supabase'
  );

drop policy if exists "Firebase users can create their plan activities" on public.plan_activities;
create policy "Firebase users can create their plan activities"
  on public.plan_activities for insert to anon, authenticated
  with check (
    not is_seeded
    and template_id is null
    and phase = 'custom'
    and
    exists (
      select 1
      from public.plans p
      where p.id = plan_activities.plan_id
        and p.owner_id = (select auth.jwt()->>'sub')
    )
    and (select auth.jwt()->>'iss') = 'https://securetoken.google.com/kopi-supabase'
    and (select auth.jwt()->>'aud') = 'kopi-supabase'
  );

drop policy if exists "Firebase users can update their plan activities" on public.plan_activities;
create policy "Firebase users can update their plan activities"
  on public.plan_activities for update to anon, authenticated
  using (
    exists (
      select 1
      from public.plans p
      where p.id = plan_activities.plan_id
        and p.owner_id = (select auth.jwt()->>'sub')
    )
    and (select auth.jwt()->>'iss') = 'https://securetoken.google.com/kopi-supabase'
    and (select auth.jwt()->>'aud') = 'kopi-supabase'
  )
  with check (
    exists (
      select 1
      from public.plans p
      where p.id = plan_activities.plan_id
        and p.owner_id = (select auth.jwt()->>'sub')
    )
    and (select auth.jwt()->>'iss') = 'https://securetoken.google.com/kopi-supabase'
    and (select auth.jwt()->>'aud') = 'kopi-supabase'
  );

drop policy if exists "Firebase users can delete their plan activities" on public.plan_activities;
create policy "Firebase users can delete their custom plan activities"
  on public.plan_activities for delete to anon, authenticated
  using (
    not is_seeded
    and template_id is null
    and phase = 'custom'
    and exists (
      select 1
      from public.plans p
      where p.id = plan_activities.plan_id
        and p.owner_id = (select auth.jwt()->>'sub')
    )
    and (select auth.jwt()->>'iss') = 'https://securetoken.google.com/kopi-supabase'
    and (select auth.jwt()->>'aud') = 'kopi-supabase'
  );

create or replace function public.create_plan_with_activities(
  p_name text,
  p_variety_id text,
  p_planting_date date
)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public, pg_temp
as $$
declare
  v_owner_id text := (select auth.jwt()->>'sub');
  v_duration_days integer;
  v_template_count integer;
  v_plan_id uuid;
begin
  if v_owner_id is null
    or (select auth.jwt()->>'iss') <> 'https://securetoken.google.com/kopi-supabase'
    or (select auth.jwt()->>'aud') <> 'kopi-supabase'
  then
    raise exception 'Firebase authentication is required' using errcode = '42501';
  end if;

  if nullif(trim(p_name), '') is null then
    raise exception 'Plan name is required' using errcode = '22023';
  end if;

  select duration_days
    into v_duration_days
    from public.rice_varieties
    where id = p_variety_id;

  if v_duration_days is null then
    raise exception 'Rice variety was not found' using errcode = '22023';
  end if;

  select count(*)
    into v_template_count
    from public.activity_templates
    where variety_id = p_variety_id;

  if v_template_count = 0 then
    raise exception 'No default activities are configured for this variety' using errcode = '22023';
  end if;

  update public.plans
    set is_active = false
    where owner_id = v_owner_id and is_active;

  insert into public.plans (
    owner_id, name, variety_id, planting_date, estimated_harvest_date, is_active
  )
  values (
    v_owner_id,
    trim(p_name),
    p_variety_id,
    p_planting_date,
    p_planting_date + v_duration_days,
    true
  )
  returning id into v_plan_id;

  insert into public.plan_activities (
    plan_id, template_id, phase, sort_order, title, description,
    scheduled_date, is_seeded
  )
  select
    v_plan_id,
    t.id,
    t.phase,
    t.sort_order,
    t.title,
    t.description,
    p_planting_date + t.days_after_planting,
    true
  from public.activity_templates t
  where t.variety_id = p_variety_id
  order by t.sort_order;

  return v_plan_id;
end;
$$;

revoke all on function public.create_plan_with_activities(text, text, date) from public;
grant execute on function public.create_plan_with_activities(text, text, date) to anon, authenticated;

create table if not exists public.user_profiles (
  owner_id text primary key,
  avatar_path text,
  updated_at timestamptz not null default now()
);

alter table public.user_profiles enable row level security;
revoke all on public.user_profiles from public, anon, authenticated;
grant select on public.user_profiles to anon, authenticated;
grant insert (owner_id, avatar_path, updated_at)
  on public.user_profiles to anon, authenticated;
grant update (owner_id, avatar_path, updated_at)
  on public.user_profiles to anon, authenticated;

drop policy if exists "Firebase users can read their profile" on public.user_profiles;
create policy "Firebase users can read their profile"
  on public.user_profiles for select to anon, authenticated
  using (
    owner_id = (select auth.jwt()->>'sub')
    and (select auth.jwt()->>'iss') = 'https://securetoken.google.com/kopi-supabase'
    and (select auth.jwt()->>'aud') = 'kopi-supabase'
  );

drop policy if exists "Firebase users can create their profile" on public.user_profiles;
create policy "Firebase users can create their profile"
  on public.user_profiles for insert to anon, authenticated
  with check (
    owner_id = (select auth.jwt()->>'sub')
    and (select auth.jwt()->>'iss') = 'https://securetoken.google.com/kopi-supabase'
    and (select auth.jwt()->>'aud') = 'kopi-supabase'
  );

drop policy if exists "Firebase users can update their profile" on public.user_profiles;
create policy "Firebase users can update their profile"
  on public.user_profiles for update to anon, authenticated
  using (
    owner_id = (select auth.jwt()->>'sub')
    and (select auth.jwt()->>'iss') = 'https://securetoken.google.com/kopi-supabase'
    and (select auth.jwt()->>'aud') = 'kopi-supabase'
  )
  with check (
    owner_id = (select auth.jwt()->>'sub')
    and (select auth.jwt()->>'iss') = 'https://securetoken.google.com/kopi-supabase'
    and (select auth.jwt()->>'aud') = 'kopi-supabase'
  );

insert into storage.buckets (
  id, name, public, file_size_limit, allowed_mime_types
)
values (
  'avatars',
  'avatars',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Firebase users can read their avatar" on storage.objects;
create policy "Firebase users can read their avatar"
  on storage.objects for select to anon, authenticated
  using (
    bucket_id = 'avatars'
    and name = (select auth.jwt()->>'sub') || '/avatar'
    and (select auth.jwt()->>'iss') = 'https://securetoken.google.com/kopi-supabase'
    and (select auth.jwt()->>'aud') = 'kopi-supabase'
  );

drop policy if exists "Firebase users can upload their avatar" on storage.objects;
create policy "Firebase users can upload their avatar"
  on storage.objects for insert to anon, authenticated
  with check (
    bucket_id = 'avatars'
    and name = (select auth.jwt()->>'sub') || '/avatar'
    and (select auth.jwt()->>'iss') = 'https://securetoken.google.com/kopi-supabase'
    and (select auth.jwt()->>'aud') = 'kopi-supabase'
  );

drop policy if exists "Firebase users can update their avatar" on storage.objects;
create policy "Firebase users can update their avatar"
  on storage.objects for update to anon, authenticated
  using (
    bucket_id = 'avatars'
    and name = (select auth.jwt()->>'sub') || '/avatar'
    and (select auth.jwt()->>'iss') = 'https://securetoken.google.com/kopi-supabase'
    and (select auth.jwt()->>'aud') = 'kopi-supabase'
  )
  with check (
    bucket_id = 'avatars'
    and name = (select auth.jwt()->>'sub') || '/avatar'
    and (select auth.jwt()->>'iss') = 'https://securetoken.google.com/kopi-supabase'
    and (select auth.jwt()->>'aud') = 'kopi-supabase'
  );
