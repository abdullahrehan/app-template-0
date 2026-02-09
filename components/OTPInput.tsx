import { useThemeColor } from "@/hooks/use-theme-color";
import React, { useRef } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

interface OTPInputProps {
  code: string;
  setCode: (code: string) => void;
  maximumLength: number;
}

export function OTPInput({ code, setCode, maximumLength }: OTPInputProps) {
  const inputRef = useRef<TextInput>(null);

  const textColor = useThemeColor("text");
  const inputBg = useThemeColor("inputBg");
  const primary = useThemeColor("primary");

  const boxArray = new Array(maximumLength).fill(0);

  // Function to handle clicking on the boxes to open keyboard
  const handlePress = () => {
    inputRef.current?.focus();
  };

  const boxDigit = (index: number) => {
    const emptyInput = "";
    const digit = code[index] || emptyInput;

    const isCurrentValue = index === code.length;
    const isLastValue = index === maximumLength - 1;
    const isCodeFull = code.length === maximumLength;

    const isFocused = isCurrentValue || (isLastValue && isCodeFull);

    return (
      <View
        key={index}
        style={[
          styles.box,
          { backgroundColor: inputBg },
          isFocused && { borderColor: primary, borderWidth: 2 },
        ]}
      >
        <Text style={[styles.boxText, { color: textColor }]}>{digit}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.boxContainer} onPress={handlePress}>
        {boxArray.map((_, index) => boxDigit(index))}
      </Pressable>

      {/* Hidden input that handles all the logic */}
      <TextInput
        ref={inputRef}
        value={code}
        onChangeText={setCode}
        maxLength={maximumLength}
        keyboardType="number-pad"
        style={styles.hiddenInput}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 30,
  },
  boxContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  box: {
    width: 45,
    height: 55,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "transparent",
  },
  boxText: {
    fontSize: 22,
    fontWeight: "bold",
  },
  hiddenInput: {
    position: "absolute",
    opacity: 0, // Keeps it functional but invisible
    width: 1,
    height: 1,
  },
});
