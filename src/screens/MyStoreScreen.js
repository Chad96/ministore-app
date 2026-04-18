import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from "react-native";
import { useStore } from "../store/useStore";
import { theme } from "../theme/theme";

// This is a functional seller dashboard for managing products
export default function MyStoreScreen({ navigation }) {
  // Replace with backend fetch in real app
  const products = useStore((state) => state.products) || [];
  const removeProduct = useStore((state) => state.removeProduct);

  const [loading, setLoading] = useState(false);

  // Simulate loading/fetch
  useEffect(() => {
    setLoading(false);
  }, [products]);

  const handleAddProduct = () => {
    navigation.navigate("ProductEdit", { mode: "add" });
  };

  const handleEditProduct = (product) => {
    navigation.navigate("ProductEdit", { mode: "edit", product });
  };

  const handleDeleteProduct = (productId) => {
    removeProduct(productId);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Store</Text>
      {loading ? (
        <ActivityIndicator color={theme.colors.primary} />
      ) : products.length === 0 ? (
        <Text style={styles.empty}>No products yet.</Text>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 100 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={{ uri: item.image || "https://via.placeholder.com/80" }}
                style={styles.productImage}
                resizeMode="cover"
              />
              <View style={styles.cardContent}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productPrice}>R{item.price}</Text>
                <View style={styles.cardActions}>
                  <TouchableOpacity
                    style={styles.editBtn}
                    onPress={() => handleEditProduct(item)}
                  >
                    <Text style={styles.editBtnText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.deleteBtn}
                    onPress={() => handleDeleteProduct(item.id)}
                  >
                    <Text style={styles.deleteBtnText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        />
      )}
      <TouchableOpacity style={styles.fab} onPress={handleAddProduct}>
        <Text style={styles.fabIcon}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: theme.colors.primary,
    marginBottom: 16,
    marginTop: 16,
    textAlign: "center",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    marginBottom: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 16,
    backgroundColor: "#eee",
  },
  cardContent: {
    flex: 1,
    justifyContent: "center",
  },
  cardActions: {
    flexDirection: "row",
    marginTop: 12,
  },
  fab: {
    position: "absolute",
    right: 24,
    bottom: 32,
    backgroundColor: theme.colors.primary,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  fabIcon: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: -2,
  },
  empty: {
    color: theme.colors.text,
    textAlign: "center",
    marginTop: 32,
    fontSize: 16,
  },
  // productItem removed, replaced by card
  productName: {
    fontSize: 18,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  productPrice: {
    color: theme.colors.secondary,
    marginTop: 4,
  },
  editBtn: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  editBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  deleteBtn: {
    backgroundColor: "#ef4444",
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  deleteBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});
