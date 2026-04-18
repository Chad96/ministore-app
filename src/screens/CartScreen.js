import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Platform,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // ✅ FIXED
import * as Linking from "expo-linking"; // ✅ for WhatsApp

import { useStore } from "../store/useStore";
import { theme } from "../theme/theme";

export default function CartScreen() {
  const cart = useStore((state) => state.cart) || [];
  const removeFromCart = useStore((state) => state.removeFromCart);
  const updateCartQuantity = useStore((state) => state.updateCartQuantity);
  const getCartTotal = useStore((state) => state.getCartTotal);

  // ✅ REAL checkout (WhatsApp)
  const handleCheckout = () => {
    if (cart.length === 0) return;

    const phone = "27712345678";

    const itemsText = cart
      .map(
        (item) =>
          `${item.quantity} x ${item.name} - R${
            item.price * item.quantity
          }`
      )
      .join("\n");

    const total = getCartTotal();

    const message = `🛒 Order Summary:\n\n${itemsText}\n\nTotal: R${total}\n\nPlease confirm my order.`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    Linking.openURL(url);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Your Cart</Text>

        {cart.length === 0 ? (
          <Text style={styles.empty}>Your cart is empty.</Text>
        ) : (
          <FlatList
            data={cart}
            keyExtractor={(item, index) => item.id + index} // ✅ safer
            contentContainerStyle={{ paddingBottom: 120 }}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.price}>R{item.price}</Text>
                </View>

                {/* Quantity Controls */}
                <View style={styles.qtyRow}>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() =>
                      updateCartQuantity(
                        item.id,
                        Math.max(1, item.quantity - 1) // ✅ safe
                      )
                    }
                  >
                    <Text style={styles.qtyBtnText}>-</Text>
                  </TouchableOpacity>

                  <Text style={styles.qtyValue}>{item.quantity}</Text>

                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() =>
                      updateCartQuantity(item.id, item.quantity + 1)
                    }
                  >
                    <Text style={styles.qtyBtnText}>+</Text>
                  </TouchableOpacity>
                </View>

                {/* Remove */}
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => removeFromCart(item.id)}
                >
                  <Text style={styles.removeBtnText}>Remove</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        )}

        {/* Checkout */}
        {cart.length > 0 && (
          <View style={styles.checkoutBar}>
            <Text style={styles.totalText}>
              Total: R{getCartTotal()}
            </Text>

            <TouchableOpacity
              style={styles.checkoutBtn}
              onPress={handleCheckout}
            >
              <Text style={styles.checkoutBtnText}>Checkout</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },

  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  title: {
    fontSize: 24,
    color: "#fff",
    marginBottom: 20,
    marginTop: 8,
    fontWeight: "bold",
  },

  item: {
    backgroundColor: theme.colors.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  name: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  price: {
    color: theme.colors.accent,
    fontWeight: "bold",
    fontSize: 15,
    marginTop: 2,
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.softCard,
    borderRadius: 10,
    marginHorizontal: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },

  qtyBtn: {
    backgroundColor: theme.colors.background,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 2,
    marginHorizontal: 2,
    borderWidth: 1,
    borderColor: theme.colors.muted,
  },

  qtyBtnText: {
    color: theme.colors.primary,
    fontSize: 18,
    fontWeight: "bold",
  },

  qtyValue: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    marginHorizontal: 6,
    minWidth: 20,
    textAlign: "center",
  },

  removeBtn: {
    marginLeft: 8,
    backgroundColor: theme.colors.background,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#EF4444",
  },

  removeBtnText: {
    color: "#EF4444",
    fontWeight: "bold",
    fontSize: 13,
  },

  checkoutBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: theme.colors.card,
    padding: 18,
    borderRadius: 14,
    marginTop: 18,
  },

  totalText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },

  checkoutBtn: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 10,
  },

  checkoutBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  empty: {
    color: theme.colors.muted,
    fontSize: 16,
    textAlign: "center",
    marginTop: 40,
  },
});