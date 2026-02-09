import { AuthButton } from "@/components/AuthButton";
import { OTPInput } from "@/components/OTPInput";
import { useThemeColor } from "@/hooks/use-theme-color";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Keyboard,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const DUMMY_CODE = "123456";

export default function VerifyEmailScreen() {
  const router = useRouter();

  // States
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  // messageStatus can be: 'none', 'error', or 'resent'
  const [messageStatus, setMessageStatus] = useState<
    "none" | "error" | "resent"
  >("none");

  const textColor = useThemeColor("text");
  const subText = useThemeColor("secondaryText");
  const primary = useThemeColor("primary");

  // Reset message when user starts typing a new code
  useEffect(() => {
    if (code.length > 0 && messageStatus === "error") {
      setMessageStatus("none");
    }
  }, [code]);

  // Timer logic
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    } else {
      setCanResend(true);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timer]);

  const handleVerify = () => {
    if (code.length < 6) return;
    setLoading(true);
    Keyboard.dismiss();

    setTimeout(() => {
      setLoading(false);
      if (code === DUMMY_CODE) {
        router.replace("/(app)");
      } else {
        setMessageStatus("error"); // Show Red Error
        setCode(""); // Clear Boxes
      }
    }, 800);
  };

  const handleResend = () => {
    if (canResend) {
      setTimer(60);
      setCanResend(false);
      setMessageStatus("resent"); // Show Green Success

      // Auto-hide resend message after 3 seconds
      setTimeout(() => setMessageStatus("none"), 3000);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: textColor }]}>Verify Account</Text>
      <Text style={[styles.desc, { color: subText }]}>
        Enter the code sent to your email. (Try{" "}
        <Text style={{ fontWeight: "bold" }}>{DUMMY_CODE}</Text>)
      </Text>

      <OTPInput code={code} setCode={setCode} maximumLength={6} />

      {/* FIXED MESSAGE ZONE: This prevents the button from jumping */}
      <View style={styles.messageZone}>
        {messageStatus === "error" && (
          <Text style={styles.errorText}>
            ❌ Incorrect code. Please try again.
          </Text>
        )}
        {messageStatus === "resent" && (
          <Text style={styles.successText}>✅ Code resent to your email!</Text>
        )}
      </View>

      <AuthButton title="Verify" onPress={handleVerify} loading={loading} />

      <TouchableOpacity
        onPress={handleResend}
        disabled={!canResend}
        style={styles.resendArea}
      >
        <Text
          style={{ color: canResend ? primary : subText, fontWeight: "600" }}
        >
          {canResend ? "Resend Code" : `Resend available in ${timer}s`}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 30, flex: 1 },
  title: { fontSize: 26, fontWeight: "bold" },
  desc: { fontSize: 15, marginTop: 8, lineHeight: 20 },

  // This view is ALWAYS 30px tall, so the button never moves
  messageZone: {
    height: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  errorText: {
    color: "#FF3B30", // Red
    fontSize: 14,
    fontWeight: "600",
  },
  successText: {
    color: "#4BB543", // Green
    fontSize: 14,
    fontWeight: "600",
  },

  resendArea: {
    marginTop: 25,
    alignItems: "center",
  },
});
