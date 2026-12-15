import { supabase } from '../../../lib/supabaseClient';

export interface TahapTanam {
  id: string;
  plan_id: string;
  nama_tahap: string;
  urutan: number;
  tanggal_rencana: string;
  tanggal_realisasi: string | null;
  status: 'belum' | 'selesai';
  catatan: string | null;
}

export async function getTahapByPlan(planId: string): Promise<TahapTanam[]> {
  const { data, error } = await supabase
    .from('tahap_tanam')
    .select('*')
    .eq('plan_id', planId)
    .order('urutan', { ascending: true });

  if (error) throw error;
  return (data as TahapTanam[]) || [];
}

export async function toggleTahapStatus(
  tahapId: string,
  currentStatus: 'belum' | 'selesai'
): Promise<TahapTanam> {
  const nextStatus = currentStatus === 'selesai' ? 'belum' : 'selesai';
  const today = new Date().toISOString().split('T')[0];

  const { data, error } = await supabase
    .from('tahap_tanam')
    .update({
      status: nextStatus,
      tanggal_realisasi: nextStatus === 'selesai' ? today : null,
    })
    .eq('id', tahapId)
    .select('*')
    .single();

  if (error) throw error;
  return data as TahapTanam;
}

export async function updateTahapDetail(
  tahapId: string,
  updates: {
    tanggal_realisasi?: string | null;
    catatan?: string | null;
    status?: 'belum' | 'selesai';
  }
): Promise<TahapTanam> {
  const { data, error } = await supabase
    .from('tahap_tanam')
    .update(updates)
    .eq('id', tahapId)
    .select('*')
    .single();

  if (error) throw error;
  return data as TahapTanam;
}
