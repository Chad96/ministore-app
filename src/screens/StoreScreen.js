import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import * as Linking from "expo-linking";
import { Ionicons } from "@expo/vector-icons";
import { useStore } from "../store/useStore";

const products = [
  {
    id: "1",
    name: "iPhone 13",
    price: 15000,
    image:
      "https://images.unsplash.com/photo-1603891128711-11b4b03bb138?w=800",
    description: "A15 Bionic chip · 5G · Super Retina XDR display",
    tags: ["Apple", "5G"],
  },
  {
    id: "2",
    name: "AirPods Pro",
    price: 2500,
    image:
      "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=800",
    description: "Active noise cancellation · Adaptive transparency",
    tags: ["Wireless", "ANC"],
  },
];

const formatPrice = (price) =>
  `R${price.toLocaleString("en-ZA")}`;

export default function StoreScreen({ route, navigation }) {
  const store = route.params?.store ?? { name: "Mini Tech" };
  const addToCart = useStore((state) => state.addToCart);

  const handleWhatsApp = () => {
    const phone = "27712345678";
    const message = `Hi, I'm interested in products from ${store.name}`;
    Linking.openURL(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    );
  };

  const openProduct = (item) =>
    navigation.navigate("Product", { product: item, store });

  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.93}
      style={styles.card}
      onPress={() => openProduct(item)}
    >
      <Image source={{ uri: item.image }} style={styles.image} />

      <LinearGradient
        colors={["transparent", "rgba(2,6,23,0.97)"]}
        locations={[0.3, 1]}
        style={styles.gradient}
      />

      {/* Price badge — frosted glass style */}
      <View style={styles.priceTag}>
        <Text style={styles.priceText}>{formatPrice(item.price)}</Text>
      </View>

      <View style={styles.content}>
        <Text numberOfLines={1} style={styles.product}>
          {item.name}
        </Text>

        <Text numberOfLines={2} style={styles.desc}>
          {item.description}
        </Text>

        {/* Tags */}
        <View style={styles.tags}>
          {item.tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.cartBtn}
            activeOpacity={0.85}
            onPress={() => addToCart(item)}
          >
            <Ionicons name="cart-outline" size={15} color="#fff" />
            <Text style={styles.cartText}>Add to cart</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.viewBtn}
            activeOpacity={0.75}
            onPress={() => openProduct(item)}
          >
            <Text style={styles.viewText}>Details</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar barStyle="light-content" />

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            {/* Live badge */}
            <View style={styles.liveBadge}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>Open now</Text>
            </View>

            <Text style={styles.title}>{store.name}</Text>
            <Text style={styles.subtitle}>
              Curated gadgets · Fast delivery
            </Text>
          </View>
        }
      />

      {/* Bottom bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.cartNavBtn}
          activeOpacity={0.88}
          onPress={() => navigation.navigate("Main", { screen: "Cart" })}
        >
          <Ionicons name="cart" size={17} color="#fff" />
          <Text style={styles.cartNavText}>View cart</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.homeNavBtn}
          activeOpacity={0.75}
          onPress={() => navigation.popToTop()}
        >
          <Text style={styles.homeNavText}>← Back to home</Text>
        </TouchableOpacity>
      </View>

      {/* WhatsApp FAB */}
      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={handleWhatsApp}
      >
        <Ionicons name="logo-whatsapp" size={22} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    paddingHorizontal: 16,
  },

  listContent: {
    paddingBottom: 150,
  },

  // ─── Header ────────────────────────────────────────────
  header: {
    marginTop: 10,
    marginBottom: 22,
  },

  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    backgroundColor: "rgba(34,197,94,0.12)",
    borderWidth: 0.5,
    borderColor: "rgba(34,197,94,0.25)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 10,
  },

  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#22c55e",
  },

  liveText: {
    color: "#4ade80",
    fontSize: 11,
    fontWeight: "600",
  },

  title: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "800",
    letterSpacing: -0.5,
    lineHeight: 32,
  },

  subtitle: {
    color: "#475569",
    marginTop: 5,
    fontSize: 13,
    fontWeight: "400",
  },

  // ─── Card ──────────────────────────────────────────────
  card: {
    borderRadius: 24,
    marginBottom: 16,
    overflow: "hidden",
    backgroundColor: "#0f172a",
  },

  image: {
    width: "100%",
    height: 210,
    resizeMode: "cover",
  },

  gradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 175,
  },

  priceTag: {
    position: "absolute",
    top: 14,
    right: 14,
    backgroundColor: "rgba(15,23,42,0.72)",
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.14)",
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 20,
  },

  priceText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 13,
    letterSpacing: 0.2,
  },

  content: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 16,
  },

  product: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: -0.3,
    marginBottom: 4,
  },

  desc: {
    color: "#94a3b8",
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 10,
  },

  // ─── Tags ─────────────────────────────────────────────
  tags: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 14,
  },

  tag: {
    backgroundColor: "rgba(59,130,246,0.14)",
    borderWidth: 0.5,
    borderColor: "rgba(59,130,246,0.3)",
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 10,
  },

  tagText: {
    color: "#93c5fd",
    fontSize: 11,
    fontWeight: "500",
  },

  // ─── Card actions ─────────────────────────────────────
  actions: {
    flexDirection: "row",
    gap: 8,
  },

  cartBtn: {
    flex: 1,
    backgroundColor: "#3b82f6",
    paddingVertical: 12,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },

  cartText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 13,
    letterSpacing: 0.1,
  },

  viewBtn: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: "rgba(148,163,184,0.25)",
    backgroundColor: "rgba(255,255,255,0.04)",
    justifyContent: "center",
  },

  viewText: {
    color: "#94a3b8",
    fontWeight: "500",
    fontSize: 13,
  },

  // ─── Bottom bar ───────────────────────────────────────
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 28,
    backgroundColor: "rgba(2,6,23,0.97)",
    borderTopWidth: 0.5,
    borderTopColor: "rgba(255,255,255,0.06)",
    gap: 8,
  },

  cartNavBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
    backgroundColor: "#3b82f6",
    paddingVertical: 15,
    borderRadius: 18,
  },

  cartNavText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },

  homeNavBtn: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.08)",
    paddingVertical: 13,
    borderRadius: 18,
    alignItems: "center",
  },

  homeNavText: {
    color: "#64748b",
    fontWeight: "500",
    fontSize: 14,
  },

  // ─── WhatsApp FAB ─────────────────────────────────────
  fab: {
    position: "absolute",
    bottom: 122,
    right: 18,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#25D366",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#25D366",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 10,
  },
});