import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialIcons } from "@expo/vector-icons";
import { theme } from "../theme/theme";

const API_URL = "http://192.168.18.105:5000/api/auth/login";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const canSubmit = email.trim().length > 0 && password.length > 0 && !loading;

  const handleLogin = async () => {
    if (!canSubmit) return;
    setLoading(true);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      });
      const data = await res.json();
      if (res.ok) {
        await AsyncStorage.multiSet([
          ["token", data.token],
          ["user", JSON.stringify(data.user)],
        ]);
        navigation.replace("Main");
      } else {
        Alert.alert("Sign in failed", data.message || "Invalid credentials");
      }
    } catch (err) {
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
    >
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Branding */}
        <View style={styles.brandingWrap}>
          <View style={styles.iconWrap}>
            <MaterialIcons name="person-outline" size={24} color={theme.colors.primary} />
          </View>
          <Text style={styles.heading}>Welcome back</Text>
          <Text style={styles.subheading}>Sign in to your account</Text>
        </View>

        {/* Section label */}
        <Text style={styles.sectionLabel}>Your details</Text>

        {/* Email input */}
        <View style={[styles.inputRow, emailFocused && styles.inputRowFocused]}>
          <MaterialIcons
            name="email"
            size={18}
            color={emailFocused ? theme.colors.primary : theme.colors.muted}
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="Email address"
            placeholderTextColor={theme.colors.muted}
            value={email}
            onChangeText={setEmail}
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            returnKeyType="next"
            selectionColor={theme.colors.primary}
          />
        </View>

        {/* Password input */}
        <View style={[styles.inputRow, passwordFocused && styles.inputRowFocused]}>
          <MaterialIcons
            name="lock-outline"
            size={18}
            color={passwordFocused ? theme.colors.primary : theme.colors.muted}
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor={theme.colors.muted}
            value={password}
            onChangeText={setPassword}
            onFocus={() => setPasswordFocused(true)}
            onBlur={() => setPasswordFocused(false)}
            secureTextEntry={!showPassword}
            returnKeyType="done"
            onSubmitEditing={handleLogin}
            selectionColor={theme.colors.primary}
          />
          <TouchableOpacity
            onPress={() => setShowPassword((v) => !v)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialIcons
              name={showPassword ? "visibility" : "visibility-off"}
              size={18}
              color={theme.colors.muted}
            />
          </TouchableOpacity>
        </View>

        {/* Forgot password */}
        <TouchableOpacity
          style={styles.forgotWrap}
          activeOpacity={0.7}
          onPress={() => navigation.navigate("ForgotPassword")}
        >
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>

        {/* Sign in button */}
        <TouchableOpacity
          style={[styles.loginBtn, !canSubmit && styles.loginBtnDisabled]}
          onPress={handleLogin}
          disabled={!canSubmit}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              <MaterialIcons name="login" size={18} color="#fff" />
              <Text style={styles.loginBtnText}>Sign in</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Sign up link */}
        <TouchableOpacity
          style={styles.signupRow}
          activeOpacity={0.7}
          onPress={() => navigation.navigate("Signup")}
        >
          <Text style={styles.signupPlain}>Don't have an account? </Text>
          <Text style={styles.signupLink}>Sign up</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 48,
  },

  // ─── Branding ─────────────────────────────────────────
  brandingWrap: {
    marginBottom: 36,
  },

  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "rgba(59,130,246,0.12)",
    borderWidth: 0.5,
    borderColor: "rgba(59,130,246,0.25)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: theme.colors.text,
    letterSpacing: -0.5,
    lineHeight: 30,
  },

  subheading: {
    color: theme.colors.muted,
    fontSize: 14,
    marginTop: 5,
    fontWeight: "400",
  },

  // ─── Section label ────────────────────────────────────
  sectionLabel: {
    color: theme.colors.muted,
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 10,
  },

  // ─── Inputs ───────────────────────────────────────────
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.softCard,
    borderRadius: 14,
    paddingHorizontal: 14,
    minHeight: 52,
    marginBottom: 12,
    borderWidth: 0.5,
    borderColor: "transparent",
  },

  inputRowFocused: {
    borderColor: "rgba(59,130,246,0.45)",
  },

  inputIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "500",
    backgroundColor: "transparent",
    padding: 0,
  },

  // ─── Forgot password ──────────────────────────────────
  forgotWrap: {
    alignSelf: "flex-end",
    marginTop: -4,
    marginBottom: 20,
  },

  forgotText: {
    color: theme.colors.primary,
    fontSize: 13,
    fontWeight: "500",
  },

  // ─── Login button ─────────────────────────────────────
  loginBtn: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 16,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  loginBtnDisabled: {
    opacity: 0.45,
  },

  loginBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 0.3,
  },

  // ─── Divider ──────────────────────────────────────────
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginVertical: 20,
  },

  dividerLine: {
    flex: 1,
    height: 0.5,
    backgroundColor: "rgba(255,255,255,0.06)",
  },

  dividerText: {
    color: theme.colors.muted,
    fontSize: 12,
  },

  // ─── Sign up link ─────────────────────────────────────
  signupRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  signupPlain: {
    color: theme.colors.muted,
    fontSize: 14,
  },

  signupLink: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: "600",
  },
});