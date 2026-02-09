import { AuthButton } from "@/components/AuthButton";
import { AuthInput } from "@/components/AuthInput";
import { useThemeColor } from "@/hooks/use-theme-color";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const textColor = useThemeColor("text");
  const subText = useThemeColor("secondaryText");
  const primary = useThemeColor("primary");

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: textColor }]}>Reset Password</Text>
      <Text style={[styles.desc, { color: subText }]}>
        Enter your email to receive a password reset link.
      </Text>

      <AuthInput placeholder="Email Address" keyboardType="email-address" />

      <AuthButton title="Send Link" onPress={() => {}} />

      <Text
        onPress={() => router.push("/(auth)/login")}
        style={[styles.backText, { color: primary }]}
      >
        Go back to Login
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 30 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  desc: { fontSize: 14, marginBottom: 25 },
  backText: { textAlign: "center", marginTop: 25, fontWeight: "600" },
});
