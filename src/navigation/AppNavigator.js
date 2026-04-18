import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TabNavigator from "./TabNavigator";
import StoreScreen from "../screens/StoreScreen";
import ProductScreen from "../screens/ProductScreen";
import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";
import ProductEditScreen from "../screens/ProductEditScreen";
import UserManagementScreen from "../screens/UserManagementScreen";
import CartScreen from "../screens/CartScreen"; // ✅ ADD THIS

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login" // ✅ optional but cleaner flow
        screenOptions={{
          headerStyle: { backgroundColor: "#0F172A" },
          headerTintColor: "#fff",
        }}
      >
        {/* Auth Screens */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Signup"
          component={SignupScreen}
          options={{ headerShown: false }}
        />

        {/* Tabs */}
        <Stack.Screen
          name="Main"
          component={TabNavigator}
          options={{ headerShown: false }}
        />

        {/* Store */}
        <Stack.Screen
          name="Store"
          component={StoreScreen}
          options={{ headerShown: false }}
        />

        {/* Product */}
        <Stack.Screen
          name="Product"
          component={ProductScreen}
          options={{
            headerShown: true,
            title: "Product Details",
          }}
        />

        {/* ✅ Cart Screen (FIXES YOUR ERROR) */}
        {/* <Stack.Screen
          name="Cart"
          component={CartScreen}
          options={{
            headerShown: true,
            title: "Your Cart",
          }}
        /> */}

        {/* Product Edit */}
        <Stack.Screen
          name="ProductEdit"
          component={ProductEditScreen}
          options={{
            headerShown: true,
            title: "Edit Product",
          }}
        />

        {/* User Management */}
        <Stack.Screen
          name="UserManagement"
          component={UserManagementScreen}
          options={{
            headerShown: true,
            title: "User Management",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}