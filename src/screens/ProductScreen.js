import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useState } from "react";
import * as Linking from "expo-linking";
import { theme } from "../theme/theme";
import { useStore } from "../store/useStore";

export default function ProductScreen({ route }) {
  const { product } = route.params || {};
  const addToCart = useStore((state) => state.addToCart);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <View style={styles.container}>
        <Text style={{ color: "#fff" }}>Product not found</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleBuyWhatsApp = () => {
    const phone = "27712345678";
    const message = `Hi, I'm interested in buying ${quantity} x ${product.name}`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>R{product.price}</Text>

        <View style={styles.qtyRow}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            <Text style={styles.qtyBtnText}>-</Text>
          </TouchableOpacity>

          <Text style={styles.qtyValue}>{quantity}</Text>

          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQuantity((q) => q + 1)}
          >
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.stickyBar}>
        <TouchableOpacity style={styles.stickyBtn} onPress={handleAddToCart}>
          <Text style={styles.stickyBtnText}>Add to Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.stickyBtnOutline}
          onPress={handleBuyWhatsApp}
        >
          <Text style={styles.stickyBtnOutlineText}>
            Buy via WhatsApp
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}