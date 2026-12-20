// Menyimpan nama plan user selama aplikasi berjalan.
// Nanti diganti dengan data dari Supabase.
let currentPlan: string | null = null;

export const planStore = {
  get: (): string | null => currentPlan,
  set: (value: string | null) => {
    currentPlan = value;
  },
};
