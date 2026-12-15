import { supabase } from "../../../lib/supabaseClient";

export interface Varietas {
  id: string;
  nama: string;
  umur_panen_hari: number;
  deskripsi: string | null;
}

export async function getAllVarietas(): Promise<Varietas[]> {
  const { data, error } = await supabase
    .from("varietas")
    .select("*")
    .order("nama", { ascending: true });

  if (error) throw error;
  return data || [];
}
