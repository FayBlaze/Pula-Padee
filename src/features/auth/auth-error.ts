import { FirebaseError } from "firebase/app";

export function getAuthErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case "auth/email-already-in-use":
        return "Email ini sudah terdaftar.";
      case "auth/invalid-email":
        return "Format email tidak valid.";
      case "auth/invalid-credential":
      case "auth/user-not-found":
      case "auth/wrong-password":
        return "Email atau sandi salah.";
      case "auth/user-disabled":
        return "Akun ini telah dinonaktifkan.";
      case "auth/weak-password":
        return "Sandi terlalu lemah. Gunakan sandi yang lebih kuat.";
      case "auth/too-many-requests":
        return "Terlalu banyak percobaan. Coba lagi nanti.";
      case "auth/network-request-failed":
        return "Tidak dapat terhubung. Periksa koneksi internet.";
      case "auth/operation-not-allowed":
        return "Login email dan sandi belum diaktifkan di Firebase.";
      default:
        return "Autentikasi gagal. Coba lagi.";
    }
  }

  return error instanceof Error ? error.message : "Terjadi kesalahan.";
}
