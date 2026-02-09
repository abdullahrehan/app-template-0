import { useThemeColor } from "@/hooks/use-theme-color";
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
} from "react-native";

interface AuthButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
}

export function AuthButton({ title, onPress, loading }: AuthButtonProps) {
  const primary = useThemeColor("primary");

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={loading}
      style={[styles.button, { backgroundColor: primary }]}
    >
      {loading ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text style={styles.buttonText}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    minHeight: 56, // Fixed height prevents jumping when loading starts
  },
  buttonText: { color: "white", fontWeight: "bold", fontSize: 16 },
});
