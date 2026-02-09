import { AuthButton } from "@/components/AuthButton";
import { AuthInput } from "@/components/AuthInput";
import { useThemeColor } from "@/hooks/use-theme-color";
import { Link, useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function SignupScreen() {
  const primary = useThemeColor("primary");
  const textColor = useThemeColor("text");
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: textColor }]}>Create Account</Text>
      <AuthInput label="Full Name" placeholder="John Doe" />
      <AuthInput
        label="Email"
        placeholder="email@example.com"
        keyboardType="email-address"
      />
      <AuthInput
        label="Password"
        placeholder="Min. 8 characters"
        secureTextEntry
      />

      <AuthButton
        title="Get Started"
        onPress={() => {
          router.push("/(auth)/verify_email");
        }}
      />

      <Link href="/(auth)/login" style={styles.backLink}>
        <Text style={{ color: primary }}>Already have an account? Login</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 30 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  backLink: { textAlign: "center", marginTop: 20 },
});
