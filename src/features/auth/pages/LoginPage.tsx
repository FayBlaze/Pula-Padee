import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import {
  GoogleAuthProvider,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { LeafPattern } from "../../../shared/components/common/LeafPattern";
import { colors } from "../../../shared/constants/colors";
import { fonts } from "../../../shared/constants/fonts";
import { auth, googleWebClientId } from "../../../shared/lib/firebase";
import { getAuthErrorMessage } from "../auth-error";

WebBrowser.maybeCompleteAuthSession();

interface LoginPageProps {
  onLogin?: () => void;
  onEmailLogin?: () => void;
  onRegister?: () => void;
}

export default function LoginPage({
  onLogin,
  onEmailLogin,
  onRegister,
}: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [sandi, setSandi] = useState("");
  const [loadingLogin, setLoadingLogin] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const androidClientId = process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID;
  const iosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
  const googleClientConfigured =
    Platform.OS === "web" ||
    (Platform.OS === "android" && Boolean(androidClientId)) ||
    (Platform.OS === "ios" && Boolean(iosClientId));

  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    webClientId: googleWebClientId,
    androidClientId,
    iosClientId,
    clientId: googleWebClientId,
  });
  const googleLoginDisabled =
    !googleClientConfigured ||
    (Platform.OS !== "web" && !request) ||
    loadingGoogle;

  const handleGoogleLogin = async () => {
    if (loadingGoogle) return;
    setLoadingGoogle(true);

    if (Platform.OS === "web") {
      try {
        await signInWithPopup(auth, new GoogleAuthProvider());
        onLogin?.();
      } catch (error) {
        Alert.alert(
          "Login Gagal",
          error instanceof Error ? error.message : "Autentikasi Google gagal.",
        );
      } finally {
        setLoadingGoogle(false);
      }
      return;
    }

    try {
      const result = await promptAsync();
      if (result.type !== "success") {
        setLoadingGoogle(false);
      }
    } catch (error) {
      setLoadingGoogle(false);
      Alert.alert(
        "Login Gagal",
        error instanceof Error ? error.message : "Autentikasi Google gagal.",
      );
    }
  };

  const handleEmailLogin = async () => {
    const normalizedEmail = email.trim();
    if (!normalizedEmail || !sandi) {
      Alert.alert("Login Gagal", "Masukkan email dan sandi.");
      return;
    }

    setLoadingLogin(true);
    try {
      await signInWithEmailAndPassword(auth, normalizedEmail, sandi);
      onEmailLogin?.();
    } catch (error) {
      Alert.alert("Login Gagal", getAuthErrorMessage(error));
    } finally {
      setLoadingLogin(false);
    }
  };

  useEffect(() => {
    if (Platform.OS === "web") return;

    if (response?.type === "success") {
      const handleGoogleSignIn = async () => {
        setLoadingGoogle(true);
        try {
          const idToken = response.params.id_token;
          if (!idToken) {
            throw new Error("Token Google tidak ditemukan.");
          }

          const credential = GoogleAuthProvider.credential(idToken);
          await signInWithCredential(auth, credential);
          onLogin?.();
        } catch (error) {
          Alert.alert(
            "Login Gagal",
            error instanceof Error ? error.message : "Terjadi kesalahan.",
          );
        } finally {
          setLoadingGoogle(false);
        }
      };

      void handleGoogleSignIn();
    } else if (response?.type === "error") {
      Alert.alert(
        "Login Gagal",
        response.error?.message ?? "Autentikasi Google gagal.",
      );
    }
  }, [onLogin, response]);

  return (
    <View style={styles.screen}>
      <LeafPattern opacity={0.25} />

      <View style={styles.card}>
        <Text style={styles.title}>MASUK</Text>
        <Text style={styles.subtitle}>Selamat datang di Pula Padee</Text>

        <Text style={styles.label}>Nama</Text>
        <View style={styles.input}>
          <Image
            source={require("../../../../assets/images/login/user.png")}
            style={styles.icon}
            resizeMode="contain"
          />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Masukkan Nama Anda"
            placeholderTextColor={colors.mutedLight}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            style={styles.inputText}
          />
        </View>

        <Text style={styles.label}>Sandi</Text>
        <View style={styles.input}>
          <Image
            source={require("../../../../assets/images/login/key.png")}
            style={styles.icon}
            resizeMode="contain"
          />
          <TextInput
            value={sandi}
            onChangeText={setSandi}
            placeholder="Masukkan Sandi"
            placeholderTextColor={colors.mutedLight}
            secureTextEntry
            style={styles.inputText}
          />
        </View>

        <Pressable onPress={onRegister} accessibilityRole="link">
          <Text style={styles.link}>
            Belum punya akun? <Text style={styles.linkAccent}>Daftar</Text>
          </Text>
        </Pressable>

        <Pressable
          style={styles.button}
          onPress={() => void handleEmailLogin()}
          disabled={loadingLogin}
          accessibilityRole="button"
          accessibilityState={{ disabled: loadingLogin }}
        >
          <Text style={styles.buttonText}>LOGIN</Text>
        </Pressable>

        <Pressable
          style={[
            styles.googleButton,
            googleLoginDisabled && styles.googleButtonDisabled,
          ]}
          onPress={() => void handleGoogleLogin()}
          disabled={googleLoginDisabled}
          accessibilityRole="button"
          accessibilityState={{ disabled: googleLoginDisabled }}
        >
          {loadingGoogle ? (
            <ActivityIndicator color={colors.text} />
          ) : (
            <Text style={styles.googleButtonText}>
              {googleClientConfigured
                ? "Masuk dengan Google"
                : "Google belum dikonfigurasi"}
            </Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    padding: 18,
  },
  card: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 24,
    gap: 10,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 28,
    color: colors.text,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.background,
    textAlign: "center",
    marginBottom: 6,
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    color: colors.background,
    marginTop: 2,
  },
  input: {
    height: 50,
    borderRadius: 12,
    backgroundColor: colors.background,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  icon: { width: 22, height: 22 },
  inputText: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.text,
  },
  link: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.background,
    marginTop: 8,
  },
  linkAccent: { color: colors.accent },
  button: {
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.text,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 6,
  },
  buttonText: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.accent,
  },
  googleButton: {
    height: 50,
    borderRadius: 12,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  googleButtonDisabled: { opacity: 0.6 },
  googleButtonText: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    color: colors.text,
  },
});
