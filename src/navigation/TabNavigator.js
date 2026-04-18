import MyStoreScreen from "../screens/MyStoreScreen";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import CartScreen from "../screens/CartScreen";
import ProfileScreen from "../screens/ProfileScreen";
import AdminPanelScreen from "../screens/AdminPanelScreen";

import { View, Text } from "react-native";
import { useStore } from "../store/useStore";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { getUser } from "../utils/auth";

const Tab = createBottomTabNavigator();

// 🛒 Badge
function CartBadge() {
  const count = useStore((state) => state.getCartCount());

  if (!count) return null;

  return (
    <View
      style={{
        position: "absolute",
        right: -10,
        top: -5,
        backgroundColor: "red",
        borderRadius: 10,
        paddingHorizontal: 6,
      }}
    >
      <Text style={{ color: "#fff", fontSize: 12 }}>{count}</Text>
    </View>
  );
}

export default function TabNavigator() {
  const [user, setUser] = React.useState({ isSeller: false, isAdmin: false });

  React.useEffect(() => {
    getUser().then((u) => {
      if (u && typeof u === "object") {
        setUser({
          ...u,
          isSeller: !!u.isSeller,
          isAdmin: !!u.isAdmin,
        });
      } else {
        setUser({ isSeller: false, isAdmin: false });
      }
    });
  }, []);

  if (!user) return null;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { backgroundColor: "#0F172A" },
        tabBarActiveTintColor: "#fff",
        tabBarInactiveTintColor: "#64748B",
        tabBarIcon: ({ color, size, focused }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Cart") {
            return (
              <View>
                <Ionicons
                  name={focused ? "cart" : "cart-outline"}
                  size={size}
                  color={color}
                />
                <CartBadge />
              </View>
            );
          } else if (route.name === "My Store") {
            iconName = focused ? "storefront" : "storefront-outline";
          } else if (route.name === "Admin Panel") {
            iconName = focused ? "settings" : "settings-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      {(user.isSeller || user.isAdmin) && (
        <Tab.Screen name="My Store" component={MyStoreScreen} />
      )}
      {user.isAdmin && (
        <Tab.Screen name="Admin Panel" component={AdminPanelScreen} />
      )}
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
