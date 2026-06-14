import { Link, router, type Href } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useAuth } from "@/providers/auth";

const dashboardRoute = "/dashboard" as Href;
const registerRoute = "/register" as Href;

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      setError("Enter your email and password.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await login({ email: trimmedEmail, password });
      router.replace(dashboardRoute);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to log in.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: "padding", default: undefined })}
      style={styles.screen}
    >
      <View style={styles.panel}>
        <Text style={styles.kicker}>MyMasjid</Text>
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>
          Sign in to manage prayers, announcements, and community updates.
        </Text>

        <View style={styles.form}>
          <TextInput
            autoCapitalize="none"
            keyboardType="email-address"
            onChangeText={setEmail}
            placeholder="Email address"
            placeholderTextColor="#71817d"
            style={styles.input}
            value={email}
          />
          <TextInput
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor="#71817d"
            secureTextEntry
            style={styles.input}
            value={password}
          />
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
          <Pressable
            disabled={isSubmitting}
            style={[styles.primaryButton, isSubmitting && styles.buttonDisabled]}
            onPress={handleLogin}
          >
            <Text style={styles.primaryButtonText}>
              {isSubmitting ? "Logging in..." : "Log in"}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.footerText}>
          New here?{" "}
          <Link href={registerRoute} style={styles.footerLink}>
            Create an account
          </Link>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#f4f0e8",
  },
  panel: {
    width: "100%",
    maxWidth: 440,
    alignSelf: "center",
    padding: 28,
    borderRadius: 8,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dde6df",
  },
  kicker: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0f6b57",
    textTransform: "uppercase",
  },
  title: {
    marginTop: 10,
    fontSize: 32,
    fontWeight: "800",
    color: "#18322f",
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    lineHeight: 23,
    color: "#566763",
  },
  form: {
    gap: 12,
    marginTop: 28,
  },
  input: {
    height: 52,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#cbd9d2",
    paddingHorizontal: 14,
    fontSize: 16,
    color: "#18322f",
    backgroundColor: "#fbfcfa",
  },
  primaryButton: {
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "#0f6b57",
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#ffffff",
  },
  errorText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#b42318",
  },
  footerText: {
    marginTop: 22,
    textAlign: "center",
    fontSize: 15,
    color: "#566763",
  },
  footerLink: {
    fontWeight: "800",
    color: "#0f6b57",
  },
});
