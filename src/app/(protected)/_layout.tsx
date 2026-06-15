import { Slot } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppFooter } from "@/components/app-footer";
import { useAuth } from "@/providers/auth";

export default function ProtectedLayout() {
  const { userName } = useAuth();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 16) }]}>
        <View style={styles.headerInner}>
          <View>
            <Text style={styles.brand}>MyMasjid</Text>
            <Text style={styles.greeting}>Assalamu alaikum, {userName}</Text>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <Slot />
      </View>

      <AppFooter />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f4f0e8",
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: "#d8e3dd",
    paddingHorizontal: 24,
    paddingBottom: 16,
    backgroundColor: "#ffffff",
  },
  headerInner: {
    width: "100%",
    maxWidth: 980,
    alignSelf: "center",
  },
  brand: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0f6b57",
    textTransform: "uppercase",
  },
  greeting: {
    marginTop: 4,
    fontSize: 20,
    fontWeight: "800",
    color: "#18322f",
  },
  content: {
    flex: 1,
  },
});
