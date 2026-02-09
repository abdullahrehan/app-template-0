import { AuthButton } from "@/components/AuthButton";
import { AuthInput } from "@/components/AuthInput";
import { useThemeColor } from "@/hooks/use-theme-color";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function LoginScreen() {
  const primary = useThemeColor("primary");
  const textColor = useThemeColor("text");

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: textColor }]}>Welcome Back</Text>
      <AuthInput
        label="Email"
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <AuthInput
        label="Password"
        placeholder="Enter your password"
        secureTextEntry
      />

      <AuthButton title="Login" onPress={() => {}} />

      <View style={styles.footer}>
        <Link href="/(auth)/forgot_password">
          <Text style={{ color: primary }}>Forgot Password?</Text>
        </Link>
        <Link href="/(auth)/signup">
          <Text style={{ color: primary }}>Create Account</Text>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 30 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  footer: { marginTop: 25, alignItems: "center", gap: 15 },
});
