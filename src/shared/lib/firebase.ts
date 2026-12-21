import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAwmMXov3I9QVZO-JOX0vgHcoB8SWJ4mRk",
  authDomain: "kopi-supabase.firebaseapp.com",
  projectId: "kopi-supabase",
  storageBucket: "kopi-supabase.firebasestorage.app",
  messagingSenderId: "496690475084",
  appId: "1:496690475084:web:90cbfda17593830a0f04e9",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const googleWebClientId =
  "496690475084-anr6vlp5of0oerpvoiji7p3a6fko2vfv.apps.googleusercontent.com";
