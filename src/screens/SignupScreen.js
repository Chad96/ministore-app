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

const API_URL = "http://192.168.18.105:5000/api/auth/register";

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);

  const [nameFocused, setNameFocused] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const canSubmit =
    name.trim().length > 0 &&
    email.trim().length > 0 &&
    password.length > 0 &&
    !loading;

  const handleSignup = async () => {
    if (!canSubmit) return;
    setLoading(true);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
          isSeller: role === "seller",
        }),
      });
      const data = await res.json();
      if (res.ok) {
        await AsyncStorage.multiSet([
          ["token", data.token],
          ["user", JSON.stringify(data.user)],
        ]);
        navigation.replace("Main");
      } else {
        Alert.alert("Sign up failed", data.message || "Could not create account");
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
            <MaterialIcons name="person-add-alt-1" size={24} color={theme.colors.primary} />
          </View>
          <Text style={styles.heading}>Create account</Text>
          <Text style={styles.subheading}>Join Mini Tech today</Text>
        </View>

        {/* Section label */}
        <Text style={styles.sectionLabel}>Your details</Text>

        {/* Name input */}
        <View style={[styles.inputRow, nameFocused && styles.inputRowFocused]}>
          <MaterialIcons
            name="person-outline"
            size={18}
            color={nameFocused ? theme.colors.primary : theme.colors.muted}
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="Full name"
            placeholderTextColor={theme.colors.muted}
            value={name}
            onChangeText={setName}
            onFocus={() => setNameFocused(true)}
            onBlur={() => setNameFocused(false)}
            autoCapitalize="words"
            returnKeyType="next"
            selectionColor={theme.colors.primary}
          />
        </View>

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
            onSubmitEditing={handleSignup}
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

        {/* Role selector */}
        <Text style={styles.sectionLabel}>I am a</Text>

        <View style={styles.roleRow}>
          <TouchableOpacity
            style={[styles.roleBtn, role === "user" && styles.roleBtnActive]}
            onPress={() => setRole("user")}
            activeOpacity={0.8}
          >
            <MaterialIcons
              name="person-outline"
              size={16}
              color={role === "user" ? theme.colors.primary : theme.colors.muted}
            />
            <Text style={[styles.roleLabel, role === "user" && styles.roleLabelActive]}>
              Buyer
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.roleBtn, role === "seller" && styles.roleBtnActive]}
            onPress={() => setRole("seller")}
            activeOpacity={0.8}
          >
            <MaterialIcons
              name="storefront"
              size={16}
              color={role === "seller" ? theme.colors.primary : theme.colors.muted}
            />
            <Text style={[styles.roleLabel, role === "seller" && styles.roleLabelActive]}>
              Seller
            </Text>
          </TouchableOpacity>
        </View>

        {/* Sign up button */}
        <TouchableOpacity
          style={[styles.signupBtn, !canSubmit && styles.signupBtnDisabled]}
          onPress={handleSignup}
          disabled={!canSubmit}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              <MaterialIcons name="person-add-alt-1" size={18} color="#fff" />
              <Text style={styles.signupBtnText}>Create account</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Login link */}
        <TouchableOpacity
          style={styles.loginRow}
          activeOpacity={0.7}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.loginPlain}>Already have an account? </Text>
          <Text style={styles.loginLink}>Sign in</Text>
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
    marginBottom: 32,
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

  // ─── Role selector ────────────────────────────────────
  roleRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },

  roleBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingVertical: 13,
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.06)",
    backgroundColor: theme.colors.softCard,
  },

  roleBtnActive: {
    borderColor: "rgba(59,130,246,0.45)",
    backgroundColor: "rgba(59,130,246,0.1)",
  },

  roleLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.muted,
  },

  roleLabelActive: {
    color: theme.colors.primary,
  },

  // ─── Sign up button ───────────────────────────────────
  signupBtn: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 16,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  signupBtnDisabled: {
    opacity: 0.45,
  },

  signupBtnText: {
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

  // ─── Login link ───────────────────────────────────────
  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  loginPlain: {
    color: theme.colors.muted,
    fontSize: 14,
  },

  loginLink: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: "600",
  },
});