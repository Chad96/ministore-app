import React from "react";
import { View } from "react-native";
import { getUser } from "../utils/auth";

// Usage: <RoleBasedView roles={['admin', 'seller']}>{children}</RoleBasedView>
export default function RoleBasedView({ roles, children }) {
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    getUser().then(setUser);
  }, []);

  if (!user) return null;
  if (
    (roles.includes("admin") && user.isAdmin) ||
    (roles.includes("seller") && user.isSeller) ||
    (roles.includes("user") && !user.isSeller && !user.isAdmin)
  ) {
    return <View>{children}</View>;
  }
  return null;
}
