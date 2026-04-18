import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function RoleNotice({ user }) {
  if (!user) return null;
  let msg = "";
  if (user.isAdmin)
    msg = "You are logged in as an Admin. You have full access.";
  else if (user.isSeller)
    msg =
      "You are logged in as a Seller. You can manage your store and products.";
  else msg = "You are logged in as a User. You can shop and manage your cart.";
  return (
    <View style={styles.notice}>
      <Text style={styles.text}>{msg}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  notice: {
    backgroundColor: "#e6f0ff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  text: { color: "#0F172A", fontWeight: "bold", textAlign: "center" },
});
