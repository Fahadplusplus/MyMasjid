import { router, type Href } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAuth } from "@/providers/auth";

const loginRoute = "/login" as Href;

export default function ProfileScreen() {
  const { logout, session, userName } = useAuth();
  const user = session?.user;

  const handleLogout = async () => {
    await logout();
    router.replace(loginRoute);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.kicker}>Profile</Text>
        <Text style={styles.title}>{userName}</Text>
      </View>

      <View style={styles.card}>
        <ProfileRow label="Name" value={user?.name} />
        <ProfileRow label="Email" value={user?.email} />
        <ProfileRow label="Role" value={user?.role} />
        <ProfileRow
          label="User ID"
          value={user?.id === undefined ? undefined : String(user.id)}
        />
        <ProfileRow label="Created" value={formatDate(user?.created_at)} />
        <ProfileRow label="Updated" value={formatDate(user?.updated_at)} />
      </View>

      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Log out</Text>
      </Pressable>
    </View>
  );
}

type ProfileRowProps = {
  label: string;
  value?: string;
};

function ProfileRow({ label, value }: ProfileRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value || "Not available"}</Text>
    </View>
  );
}

function formatDate(value?: string) {
  if (!value) {
    return undefined;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    padding: 24,
  },
  header: {
    width: "100%",
  },
  kicker: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0f6b57",
    textTransform: "uppercase",
  },
  title: {
    marginTop: 8,
    fontSize: 30,
    fontWeight: "800",
    color: "#18322f",
  },
  card: {
    marginTop: 28,
    borderRadius: 8,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dde6df",
  },
  row: {
    gap: 6,
    paddingHorizontal: 22,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#edf2ee",
  },
  rowLabel: {
    fontSize: 13,
    fontWeight: "800",
    color: "#7b6442",
    textTransform: "uppercase",
  },
  rowValue: {
    fontSize: 17,
    fontWeight: "700",
    color: "#18322f",
  },
  logoutButton: {
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 18,
    borderRadius: 8,
    backgroundColor: "#b42318",
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#ffffff",
  },
});
