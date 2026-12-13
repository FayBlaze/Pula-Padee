# Pula Padee
desc Singkat

## Database

**1. `profiles`** (data tambahan user, terhubung ke `auth.users`)

| Kolom | Tipe data | Keterangan |
|---|---|---|
| id | uuid | Primary key, sama dengan `auth.users.id` |
| nama | text | Nama petani |
| no_hp | text | Opsional |
| created_at | timestamptz | Waktu akun dibuat |

**2. `varietas`** (master data, diisi sekali dan hanya dibaca user)

| Kolom | Tipe data | Keterangan |
|---|---|---|
| id | uuid | Primary key |
| nama | text | Misalnya "Ciherang", "IR64", "Inpari 32" |
| umur_panen_hari | integer | Misalnya 115 hari |
| deskripsi | text | Opsional, ciri atau keunggulan varietas |

**3. `plan`** (siklus tanam milik user, CRUD penuh)

| Kolom | Tipe data | Keterangan |
|---|---|---|
| id | uuid | Primary key |
| user_id | uuid | Foreign key ke `auth.users`, pemilik plan |
| varietas_id | uuid | Foreign key ke `varietas` |
| nama_plan | text | Misalnya "Sawah Utara Musim Hujan" |
| tanggal_tanam | date | Tanggal mulai tanam |
| tanggal_panen_estimasi | date | Tanggal tanam ditambah umur varietas |
| status | text | "berjalan" atau "selesai" |
| created_at | timestamptz | Waktu dibuat |
| updated_at | timestamptz | Waktu terakhir diubah |

**4. `tahap_tanam`** (jadwal satu musim tanam, dibuat otomatis saat plan disimpan)

| Kolom | Tipe data | Keterangan |
|---|---|---|
| id | uuid | Primary key |
| plan_id | uuid | Foreign key ke `plan`, ikut terhapus jika plan dihapus |
| nama_tahap | text | Misalnya "Penyemaian", "Pemupukan dasar", "Panen" |
| urutan | integer | Urutan tahap dalam satu musim tanam |
| tanggal_rencana | date | Dihitung dari tanggal tanam ditambah selisih hari tahap |
| tanggal_realisasi | date | Tanggal benar-benar dikerjakan, opsional |
| status | text | "belum" atau "selesai" |
| catatan | text | Misalnya "urea 50 kg", opsional |

**Aturan yang perlu dijaga:**
- Saat plan disimpan, aplikasi membuat baris `tahap_tanam` sekaligus dari daftar tahap tetap.
- Jika `tanggal_tanam` diubah, `tanggal_rencana` semua tahap ikut dihitung ulang.
- User tidak bisa menambah atau menghapus tahap. Operasi yang diizinkan hanya mengubah `status`, `tanggal_realisasi`, dan `catatan`.
- Saat plan dihapus, semua tahapnya ikut terhapus (lewat `ON DELETE CASCADE`).
- Status plan menjadi "selesai" otomatis ketika tahap terakhir (Panen) berstatus "selesai", dan kembali "berjalan" jika status tahap tersebut diubah kembali ke "belum".
- Progress tidak disimpan, melainkan dihitung dari jumlah tahap "selesai" dibagi total tahap.

## Strktur File

```text
Pula-Padee/
│
├── assets/                         # Aset statis
│   ├── images/                     # Foto varietas dan latar halaman
│   ├── icons/                      # Ikon tahap dan logo
│   ├── illustrations/              # Ilustrasi empty state dan onboarding
│   └── fonts/                      # Font lokal
│
├── public/                         # File yang langsung diakses browser
│   ├── favicon.ico
│   └── manifest.json
│
├── src/                            # Seluruh kode aplikasi
│   │
│   ├── app/                        # Inti aplikasi
│   │   ├── App.jsx                 # Komponen utama
│   │   ├── main.jsx                # Titik masuk aplikasi
│   │   ├── routes.jsx              # Daftar rute halaman
│   │   │
│   │   ├── providers/
│   │   │   └── AuthProvider.jsx    # Status login seluruh aplikasi
│   │   │
│   │   └── layouts/
│   │       ├── MainLayout.jsx      # Navbar dan sidebar setelah login
│   │       └── AuthLayout.jsx      # Layout login dan register
│   │
│   ├── features/                   # Fitur berdasarkan domain
│   │   │
│   │   ├── auth/                   # Login, register, logout
│   │   │   ├── components/
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   └── RegisterForm.jsx
│   │   │   ├── pages/
│   │   │   │   ├── LoginPage.jsx
│   │   │   │   └── RegisterPage.jsx
│   │   │   ├── services/
│   │   │   │   └── authService.js
│   │   │   └── hooks/
│   │   │       └── useAuth.js
│   │   │
│   │   ├── profile/                # Tabel profiles
│   │   │   ├── components/
│   │   │   │   └── ProfileForm.jsx
│   │   │   ├── pages/
│   │   │   │   └── ProfilePage.jsx
│   │   │   ├── services/
│   │   │   │   └── profileService.js
│   │   │   └── hooks/
│   │   │       └── useProfile.js
│   │   │
│   │   ├── varietas/               # Tabel varietas (read-only)
│   │   │   ├── components/
│   │   │   │   └── VarietasSelect.jsx
│   │   │   ├── services/
│   │   │   │   └── varietasService.js
│   │   │   └── hooks/
│   │   │       └── useVarietas.js
│   │   │
│   │   ├── plan/                   # Tabel plan (CRUD penuh)
│   │   │   ├── components/
│   │   │   │   ├── PlanCard.jsx
│   │   │   │   ├── PlanForm.jsx
│   │   │   │   └── PlanStatusBadge.jsx
│   │   │   ├── pages/
│   │   │   │   ├── DashboardPage.jsx
│   │   │   │   ├── PlanListPage.jsx
│   │   │   │   ├── PlanDetailPage.jsx
│   │   │   │   └── PlanFormPage.jsx
│   │   │   ├── services/
│   │   │   │   └── planService.js
│   │   │   ├── hooks/
│   │   │   │   ├── usePlans.js
│   │   │   │   └── usePlanDetail.js
│   │   │   └── utils/
│   │   │       └── planProgress.js
│   │   │
│   │   └── tahap/                  # Tabel tahap_tanam
│   │       ├── components/
│   │       │   ├── TahapTimeline.jsx
│   │       │   ├── TahapItem.jsx
│   │       │   ├── TahapForm.jsx
│   │       │   └── TahapStatusBadge.jsx
│   │       ├── constants/
│   │       │   └── tahapTemplate.js
│   │       ├── services/
│   │       │   └── tahapService.js
│   │       └── hooks/
│   │           └── useTahap.js
│   │
│   ├── shared/                     # Komponen lintas fitur
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   ├── Loading.jsx
│   │   │   │   └── EmptyState.jsx
│   │   │   │
│   │   │   └── layout/
│   │   │       ├── Navbar.jsx
│   │   │       ├── Sidebar.jsx
│   │   │       └── ProtectedRoute.jsx
│   │   │
│   │   ├── hooks/                  # Hook umum
│   │   ├── utils/
│   │   │   ├── dateHelpers.js
│   │   │   ├── formatters.js
│   │   │   └── validators.js
│   │   │
│   │   └── constants/
│   │       └── status.js
│   │
│   ├── lib/
│   │   └── sup