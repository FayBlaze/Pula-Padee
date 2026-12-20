import { router } from "expo-router";

// Kembali ke halaman sebelumnya. Kalau tidak ada riwayat
// (misalnya halaman dibuka langsung lewat URL), pergi ke fallback.
export function goBackOr(fallback: string) {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace(fallback as any);
  }
}
