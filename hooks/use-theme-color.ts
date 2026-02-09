import { Colors } from "@/constants/theme";
import { useColorScheme } from "react-native";

export function useThemeColor(
  colorName: keyof typeof Colors.light & keyof typeof Colors.dark,
  props?: { light?: string; dark?: string }, // Now second and optional (?)
) {
  const theme = useColorScheme() ?? "light";

  // If props exist, check if there is an override for the current theme
  const colorFromProps = props ? props[theme] : undefined;

  if (colorFromProps) {
    return colorFromProps;
  } else {
    // Default to the color from our theme constant
    return Colors[theme][colorName];
  }
}
