import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import {
  NamazName,
  NamazTiming,
  useNamazTimings,
} from "@/providers/namaz-timings";
import { useAuth } from "@/providers/auth";

export default function DashboardScreen() {
  const { session } = useAuth();
  const isImam = session?.user.role?.toLowerCase() === "imam";

  if (isImam) {
    return <ImamDashboard />;
  }

  return <UserDashboard />;
}

function UserDashboard() {
  const { timings } = useNamazTimings();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.kicker}>Dashboard</Text>
        <Text style={styles.title}>Namaz timings</Text>
      </View>

      <View style={styles.grid}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Today</Text>
          <Text style={styles.cardValue}>5 prayers</Text>
          <Text style={styles.cardText}>Prayer schedule is ready to follow.</Text>
        </View>

        <View style={styles.timingCard}>
          {timings.map((timing) => (
            <TimingRow key={timing.name} timing={timing} />
          ))}
        </View>
      </View>
    </View>
  );
}

function ImamDashboard() {
  const { timings, updateTimings } = useNamazTimings();
  const [draftTimings, setDraftTimings] = useState<Partial<Record<NamazName, string>>>({});
  const [status, setStatus] = useState("");

  const handleChangeTiming = (name: NamazName, time: string) => {
    setDraftTimings((currentTimings) => ({
      ...currentTimings,
      [name]: time,
    }));
    setStatus("");
  };

  const handleSave = async () => {
    await updateTimings(
      timings.map((timing) => ({
        ...timing,
        time: (draftTimings[timing.name] ?? timing.time).trim(),
      })),
    );
    setDraftTimings({});
    setStatus("Namaz timings updated.");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.kicker}>Imam dashboard</Text>
        <Text style={styles.title}>Change namaz timings</Text>
      </View>

      <View style={styles.editorCard}>
        {timings.map((timing) => {
          const draftTime = draftTimings[timing.name] ?? timing.time;

          return (
            <View style={styles.editorRow} key={timing.name}>
              <Text style={styles.editorLabel}>{timing.name}</Text>
              <TextInput
                keyboardType="numbers-and-punctuation"
                onChangeText={(time) => handleChangeTiming(timing.name, time)}
                placeholder="HH:MM"
                placeholderTextColor="#71817d"
                style={styles.timeInput}
                value={draftTime}
              />
            </View>
          );
        })}

        {status ? <Text style={styles.successText}>{status}</Text> : null}

        <Pressable style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save timings</Text>
        </Pressable>
      </View>
    </View>
  );
}

function TimingRow({ timing }: { timing: NamazTiming }) {
  return (
    <View style={styles.timingRow}>
      <Text style={styles.timingName}>{timing.name}</Text>
      <Text style={styles.timingTime}>{timing.time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    maxWidth: 980,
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
  grid: {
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
  timingCard: {
    borderRadius: 8,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dde6df",
  },
  timingRow: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#edf2ee",
  },
  timingName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#18322f",
  },
  timingTime: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0f6b57",
  },
  editorCard: {
    gap: 14,
    marginTop: 28,
    padding: 20,
    borderRadius: 8,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dde6df",
  },
  editorRow: {
    gap: 8,
  },
  editorLabel: {
    fontSize: 13,
    fontWeight: "800",
    color: "#7b6442",
    textTransform: "uppercase",
  },
  timeInput: {
    height: 50,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#cbd9d2",
    paddingHorizontal: 14,
    fontSize: 17,
    fontWeight: "700",
    color: "#18322f",
    backgroundColor: "#fbfcfa",
  },
  successText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f6b57",
  },
  saveButton: {
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "#0f6b57",
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#ffffff",
  },
});
