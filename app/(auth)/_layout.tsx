import { useThemeColor } from "@/hooks/use-theme-color";
import { Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AuthLayout() {
  const backgroundColor = useThemeColor("background");
  const textColor = useThemeColor("text");
  const subTextColor = useThemeColor("secondaryText");

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      {/* PERSISTENT UI: Logo/Header shown on all auth screens */}
      <View style={styles.header}>
        <View style={styles.logoCircle} />
        <Text style={[styles.brandName, { color: textColor }]}>NEXUS</Text>
        <Text style={[styles.subtitle, { color: subTextColor }]}>
          Your journey starts here
        </Text>
      </View>

      <View style={styles.stackContainer}>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "transparent" }, // Vital for theme consistency
            animation: "slide_from_right",
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { alignItems: "center", marginTop: 40, marginBottom: 20 },
  logoCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#007AFF",
    marginBottom: 10,
  },
  brandName: { fontSize: 28, fontWeight: "800", letterSpacing: 2 },
  subtitle: { fontSize: 14, marginTop: 4 },
  stackContainer: { flex: 1 },
});
