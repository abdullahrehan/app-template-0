import { useThemeColor } from "@/hooks/use-theme-color";
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
} from "react-native";

// We extend TextInputProps so we get all standard props like secureTextEntry, autoCorrect, etc.
interface AuthInputProps extends TextInputProps {
  label?: string;
}

export function AuthInput({ label, style, ...props }: AuthInputProps) {
  const textColor = useThemeColor("text");
  const inputBg = useThemeColor("inputBg");
  const placeholderColor = useThemeColor("placeholder");

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, { color: textColor }]}>{label}</Text>
      )}
      <TextInput
        placeholderTextColor={placeholderColor}
        style={[
          styles.input,
          { backgroundColor: inputBg, color: textColor },
          style,
        ]}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 15 },
  label: { fontSize: 14, fontWeight: "600", marginBottom: 8, marginLeft: 4 },
  input: { padding: 16, borderRadius: 12, fontSize: 16 },
});
