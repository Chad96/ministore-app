import React, { useEffect, useState } from "react";
import { View, Text, Button, FlatList, StyleSheet, Alert } from "react-native";
import { getToken } from "../utils/auth";

const mockUsers = [
  {
    _id: "1",
    name: "Alice",
    email: "alice@email.com",
    isSeller: false,
    isAdmin: false,
  },
  {
    _id: "2",
    name: "Bob",
    email: "bob@email.com",
    isSeller: true,
    isAdmin: false,
  },
  {
    _id: "3",
    name: "Carol",
    email: "carol@email.com",
    isSeller: false,
    isAdmin: true,
  },
];

export default function UserManagementScreen() {
  const [users, setUsers] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const token = await getToken();
      const res = await fetch("http://192.168.18.105:5000/api/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      } else {
        setUsers(mockUsers);
      }
    } catch {
      setUsers(mockUsers);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handlePromote = async (id, to) => {
    try {
      const token = await getToken();
      const res = await fetch(
        `http://192.168.18.105:5000/api/users/${id}/promote`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ to }),
        },
      );
      if (res.ok) fetchUsers();
      else Alert.alert("Error", "Failed to promote user");
    } catch {
      Alert.alert("Error", "Failed to promote user");
    }
  };

  const handleDemote = async (id, from) => {
    try {
      const token = await getToken();
      const res = await fetch(
        `http://192.168.18.105:5000/api/users/${id}/demote`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ from }),
        },
      );
      if (res.ok) fetchUsers();
      else Alert.alert("Error", "Failed to demote user");
    } catch {
      Alert.alert("Error", "Failed to demote user");
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = await getToken();
      const res = await fetch(`http://192.168.18.105:5000/api/users/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) fetchUsers();
      else Alert.alert("Error", "Failed to delete user");
    } catch {
      Alert.alert("Error", "Failed to delete user");
    }
  };

  if (loading)
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>User Management</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item._id || item.id}
        renderItem={({ item }) => (
          <View style={styles.userCard}>
            <Text style={styles.name}>
              {item.name} ({item.email})
            </Text>
            <Text style={styles.role}>
              Role: {item.isAdmin ? "Admin" : item.isSeller ? "Seller" : "User"}
            </Text>
            <View style={styles.actions}>
              {!item.isSeller && (
                <Button
                  title="Promote Seller"
                  onPress={() => handlePromote(item._id, "seller")}
                />
              )}
              {!item.isAdmin && (
                <Button
                  title="Promote Admin"
                  onPress={() => handlePromote(item._id, "admin")}
                />
              )}
              {item.isSeller && (
                <Button
                  title="Demote Seller"
                  onPress={() => handleDemote(item._id, "seller")}
                />
              )}
              {item.isAdmin && (
                <Button
                  title="Demote Admin"
                  onPress={() => handleDemote(item._id, "admin")}
                />
              )}
              <Button
                title="Delete"
                color="#d9534f"
                onPress={() => handleDelete(item._id)}
              />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 24 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
    alignSelf: "center",
  },
  userCard: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  name: { fontWeight: "bold", fontSize: 16 },
  role: { color: "#007bff", marginBottom: 8 },
  actions: { flexDirection: "row", justifyContent: "space-between" },
});
