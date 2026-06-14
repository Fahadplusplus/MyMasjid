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
const loginRoute = "/login" as Href;

export default function RegisterScreen() {
  const { register } = useAuth();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");

  const handleRegister = async () => {
    const trimmedEmail = email.trim();
    const trimmedName = name.trim();

    if (!trimmedName || !trimmedEmail || !password || !passwordConfirmation) {
      setError("Enter name, email, password, and password confirmation.");
      return;
    }

    if (password !== passwordConfirmation) {
      setError("Password confirmation must match password.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await register({
        name: trimmedName,
        email: trimmedEmail,
        password,
        password_confirmation: passwordConfirmation,
        role: "namazi",
      });
      router.replace(dashboardRoute);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to register.",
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
        <Text style={styles.title}>Create account</Text>
        <Text style={styles.subtitle}>
          Start a protected workspace for your masjid team.
        </Text>

        <View style={styles.form}>
          <TextInput
            onChangeText={setName}
            placeholder="Name"
            placeholderTextColor="#71817d"
            style={styles.input}
            value={name}
          />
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
          <TextInput
            onChangeText={setPasswordConfirmation}
            placeholder="Confirm password"
            placeholderTextColor="#71817d"
            secureTextEntry
            style={styles.input}
            value={passwordConfirmation}
          />
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
          <Pressable
            disabled={isSubmitting}
            style={[styles.primaryButton, isSubmitting && styles.buttonDisabled]}
            onPress={handleRegister}
          >
            <Text style={styles.primaryButtonText}>
              {isSubmitting ? "Creating account..." : "Register"}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.footerText}>
          Already have an account?{" "}
          <Link href={loginRoute} style={styles.footerLink}>
            Log in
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
