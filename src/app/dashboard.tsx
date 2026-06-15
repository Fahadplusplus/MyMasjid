import { StyleSheet, Text, View } from "react-native";

import { AppFooter } from "@/components/app-footer"
import { useAuth } from "@/providers/auth";

export default function DashboardScreen() {
  const { userName } = useAuth();

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.kicker}>Protected dashboard</Text>
          <Text style={styles.title}>Assalamu alaikum, {userName}</Text>
        </View>

        <View style={styles.grid}>
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Today</Text>
            <Text style={styles.cardValue}>5 prayers</Text>
            <Text style={styles.cardText}>Prayer schedule is ready to review.</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Community</Text>
            <Text style={styles.cardValue}>128 members</Text>
            <Text style={styles.cardText}>
              Keep member records and updates together.
            </Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Announcements</Text>
            <Text style={styles.cardValue}>3 drafts</Text>
            <Text style={styles.cardText}>Prepare khutbah notes and event notices.</Text>
          </View>
        </View>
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
  content: {
    flex: 1,
    padding: 24,
  },
  header: {
    width: "100%",
    maxWidth: 980,
    alignSelf: "center",
    marginTop: 36,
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
  grid: {
    width: "100%",
    maxWidth: 980,
    alignSelf: "center",
    gap: 14,
    marginTop: 28,
  },
  card: {
    padding: 22,
    borderRadius: 8,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dde6df",
  },
  cardLabel: {
    fontSize: 13,
    fontWeight: "800",
    color: "#7b6442",
    textTransform: "uppercase",
  },
  cardValue: {
    marginTop: 8,
    fontSize: 24,
    fontWeight: "800",
    color: "#18322f",
  },
  cardText: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: "#566763",
  },
});
