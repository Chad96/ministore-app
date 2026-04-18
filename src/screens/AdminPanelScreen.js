import { View, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function AdminPanelScreen() {
  const navigation = useNavigation();
  // TODO: Fetch and manage all users, sellers, stores, products
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Panel</Text>
      <Text style={styles.info}>
        Manage users, sellers, stores, and products here.
      </Text>
      {/* Add admin management UI here */}
      <Button
        title="View All Users"
        onPress={() => navigation.navigate("UserManagement")}
      />
      <Button
        title="View All Stores"
        onPress={() => alert("View Stores (to implement)")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 24,
  },
  title: { fontSize: 32, fontWeight: "bold", marginBottom: 24 },
  info: { fontSize: 16, marginBottom: 24, color: "#64748B" },
});
