import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
  LinearGradient,
} from "react-native";
import { theme } from "../theme/theme";
import RoleBasedView from "../components/RoleBasedView";

const stores = [
  {
    id: "1",
    name: "Mini Tech",
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=250&fit=crop",
  },
  {
    id: "2",
    name: "Mini Fashion",
    category: "Clothing",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop",
  },
];

const categories = [
  { id: "1", name: "Electronics", icon: "📱", color: "#3B82F6" },
  { id: "2", name: "Fashion", icon: "👔", color: "#EC4899" },
  { id: "3", name: "Home", icon: "🏠", color: "#F59E0B" },
  { id: "4", name: "Food", icon: "🍔", color: "#10B981" },
];

const featuredProducts = [
  {
    id: "1",
    name: "Premium Headphones",
    price: "R299",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
  },
  {
    id: "2",
    name: "Designer Watch",
    price: "R199",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
  },
  {
    id: "3",
    name: "Wireless Speaker",
    price: "R149",
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop",
  },
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>MiniStore</Text>
        <Text style={styles.tagline}>Shop smarter via WhatsApp</Text>
      </View>

      {/* Search Bar */}
      <TextInput
        placeholder="Search stores..."
        placeholderTextColor="#64748B"
        style={styles.search}
      />

      {/* Hero Banner */}
      <TouchableOpacity style={styles.heroBanner}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=600&h=300&fit=crop",
          }}
          style={styles.heroImage}
        />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>Summer Sale</Text>
          <Text style={styles.heroSubtitle}>Up to 50% OFF</Text>
        </View>
      </TouchableOpacity>

      {/* Seller/Store Management (Role-based) */}
      <RoleBasedView roles={["admin", "seller"]}>
        <TouchableOpacity
          style={{
            backgroundColor: "#0F172A",
            padding: 16,
            borderRadius: 10,
            marginHorizontal: 20,
            marginBottom: 16,
          }}
          onPress={() => alert("Go to store management (implement logic)")}
        >
          <Text
            style={{ color: "#fff", fontWeight: "bold", textAlign: "center" }}
          >
            Manage Store / Products
          </Text>
        </TouchableOpacity>
      </RoleBasedView>

      {/* Categories Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <FlatList
          data={categories}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.categoryCard, { backgroundColor: item.color }]}
            >
              <Text style={styles.categoryIcon}>{item.icon}</Text>
              <Text style={styles.categoryName}>{item.name}</Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Featured Products Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Products</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All →</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={featuredProducts}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.productCard}>
              <Image source={{ uri: item.image }} style={styles.productImage} />
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productPrice}>{item.price}</Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.productsList}
        />
      </View>

      {/* Popular Stores Section */}
      <View style={[styles.section, { marginBottom: 30 }]}>
        <Text style={styles.sectionTitle}>Popular Stores</Text>

        {stores.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.storeCard}
            onPress={() => navigation.navigate("Store", { store: item })}
          >
            <Image source={{ uri: item.image }} style={styles.storeImage} />
            <View style={styles.storeInfo}>
              <Text style={styles.storeName}>{item.name}</Text>
              <Text style={styles.storeCategory}>{item.category}</Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 10,
  },
  logo: {
    fontSize: 34,
    fontWeight: "bold",
    color: theme.colors.text,
    marginBottom: 4,
  },
  tagline: {
    color: theme.colors.muted,
    fontSize: 14,
  },
  search: {
    backgroundColor: theme.colors.softCard,
    padding: 14,
    borderRadius: 14,
    color: "#fff",
    marginHorizontal: 20,
    marginVertical: 16,
  },
  heroBanner: {
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 16,
    overflow: "hidden",
    height: 200,
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    padding: 20,
    justifyContent: "flex-end",
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  heroSubtitle: {
    fontSize: 16,
    color: "#FFD700",
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  seeAll: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: "600",
  },
  categoriesList: {
    paddingRight: 10,
  },
  categoryCard: {
    width: 90,
    height: 110,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    opacity: 0.9,
  },
  categoryIcon: {
    fontSize: 36,
    marginBottom: 6,
  },
  categoryName: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  productsList: {
    paddingRight: 10,
  },
  productCard: {
    width: 140,
    marginRight: 12,
    borderRadius: 12,
    backgroundColor: theme.colors.card,
    overflow: "hidden",
  },
  productImage: {
    width: "100%",
    height: 140,
  },
  productName: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    padding: 10,
  },
  productPrice: {
    color: theme.colors.accent,
    fontSize: 16,
    fontWeight: "bold",
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  storeCard: {
    backgroundColor: theme.colors.card,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: "row",
    overflow: "hidden",
    alignItems: "center",
  },
  storeImage: {
    width: 100,
    height: 100,
  },
  storeInfo: {
    flex: 1,
    paddingHorizontal: 16,
  },
  storeName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  storeCategory: {
    color: theme.colors.muted,
    marginTop: 4,
    fontSize: 13,
  },
  arrow: {
    color: theme.colors.primary,
    fontSize: 20,
    fontWeight: "bold",
    paddingRight: 16,
  },
});
