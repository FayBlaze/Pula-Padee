import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { auth } from "./firebase";

let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (client) return client;

  const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    throw new Error(
      "Atur EXPO_PUBLIC_SUPABASE_URL dan EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY sebelum memakai data plan.",
    );
  }

  client = createClient(url, publishableKey, {
    accessToken: async () => {
      const user = auth.currentUser;
      return user ? user.getIdToken() : null;
    },
  });

  return client;
}
