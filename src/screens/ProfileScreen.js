import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { getUser, logout } from "../utils/auth";
import RoleNotice from "../components/RoleNotice";
import { MaterialIcons } from "@expo/vector-icons";
import { theme } from "../theme/theme";

const ROLE_CONFIG = {
  admin: {
    label: "Admin",
    icon: "admin-panel-settings",
    color: "#a78bfa",
    bg: "rgba(167,139,250,0.12)",
    border: "rgba(167,139,250,0.25)",
  },
  seller: {
    label: "Seller",
    icon: "storefront",
    color: theme.colors.primary,
    bg: "rgba(59,130,246,0.12)",
    border: "rgba(59,130,246,0.25)",
  },
  user: {
    label: "Buyer",
    icon: "person-outline",
    color: theme.colors.primary,
    bg: "rgba(59,130,246,0.12)",
    border: "rgba(59,130,246,0.25)",
  },
};

const getInitials = (name = "") =>
  name
    .trim()
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

const getRoleKey = (user) => {
  if (user?.isAdmin) return "admin";
  if (user?.isSeller) return "seller";
  return "user";
};

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUser().then(setUser);
  }, []);

  if (!user) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar barStyle="light-content" />
        <ActivityIndicator color={theme.colors.primary} />
      </View>
    );
  }

  const roleKey = getRoleKey(user);
  const role = ROLE_CONFIG[roleKey];
  const initials = getInitials(user.name);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.heading}>Profile</Text>

      <RoleNotice user={user} />

      {/* Avatar + name */}
      <View style={styles.avatarWrap}>
        <View style={styles.avatar}>
          <Text style={styles.avatarInitials}>{initials}</Text>
        </View>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>

        {/* Role badge */}
        <View
          style={[
            styles.roleBadge,
            { backgroundColor: role.bg, borderColor: role.border },
          ]}
        >
          <MaterialIcons name={role.icon} size={12} color={role.color} />
          <Text style={[styles.roleBadgeText, { color: role.color }]}>
            {role.label}
          </Text>
        </View>
      </View>

      {/* Info card */}
      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <View style={styles.infoLabelWrap}>
            <MaterialIcons name="person-outline" size={16} color={theme.colors.muted} />
            <Text style={styles.infoLabel}>Name</Text>
          </View>
          <Text style={styles.infoValue}>{user.name}</Text>
        </View>

        <View style={styles.infoDivider} />

        <View style={styles.infoRow}>
          <View style={styles.infoLabelWrap}>
            <MaterialIcons name="email" size={16} color={theme.colors.muted} />
            <Text style={styles.infoLabel}>Email</Text>
          </View>
          <Text style={styles.infoValue} numberOfLines={1}>
            {user.email}
          </Text>
        </View>

        <View style={styles.infoDivider} />

        <View style={styles.infoRow}>
          <View style={styles.infoLabelWrap}>
            <MaterialIcons name="badge" size={16} color={theme.colors.muted} />
            <Text style={styles.infoLabel}>Account type</Text>
          </View>
          <Text style={styles.infoValue}>{role.label}</Text>
        </View>
      </View>

      {/* Logout button */}
      <TouchableOpacity
        style={styles.logoutBtn}
        activeOpacity={0.8}
        onPress={() => logout(navigation)}
      >
        <MaterialIcons name="logout" size={17} color="#f87171" />
        <Text style={styles.logoutText}>Log out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 48,
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: theme.colors.background,
    alignItems: "center",
    justifyContent: "center",
  },

  // ─── Heading ──────────────────────────────────────────
  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: theme.colors.text,
    letterSpacing: -0.5,
    marginBottom: 20,
  },

  // ─── Avatar block ─────────────────────────────────────
  avatarWrap: {
    alignItems: "center",
    marginBottom: 24,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: "rgba(59,130,246,0.14)",
    borderWidth: 0.5,
    borderColor: "rgba(59,130,246,0.3)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },

  avatarInitials: {
    color: theme.colors.primary,
    fontSize: 26,
    fontWeight: "700",
    letterSpacing: -0.5,
  },

  userName: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: -0.3,
  },

  userEmail: {
    color: theme.colors.muted,
    fontSize: 13,
    marginTop: 3,
    marginBottom: 10,
  },

  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 0.5,
  },

  roleBadgeText: {
    fontSize: 11,
    fontWeight: "600",
  },

  // ─── Info card ────────────────────────────────────────
  infoCard: {
    backgroundColor: theme.colors.softCard,
    borderRadius: 18,
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.06)",
    overflow: "hidden",
    marginBottom: 16,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },

  infoDivider: {
    height: 0.5,
    backgroundColor: "rgba(255,255,255,0.06)",
    marginHorizontal: 16,
  },

  infoLabelWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  infoLabel: {
    color: theme.colors.muted,
    fontSize: 14,
  },

  infoValue: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: "500",
    maxWidth: "55%",
    textAlign: "right",
  },

  // ─── Logout button ────────────────────────────────────
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "rgba(239,68,68,0.08)",
    borderWidth: 0.5,
    borderColor: "rgba(239,68,68,0.22)",
    borderRadius: 16,
    paddingVertical: 15,
  },

  logoutText: {
    color: "#f87171",
    fontSize: 15,
    fontWeight: "600",
  },
});