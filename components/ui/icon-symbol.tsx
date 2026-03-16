// Universal icon component that works on iOS, Android and Web

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { ComponentProps } from "react";
import { OpaqueColorValue, StyleProp, TextStyle } from "react-native";

type IconMapping = Record<string, ComponentProps<typeof MaterialIcons>["name"]>;

const MAPPING: IconMapping = {
  // Home
  "house.fill": "home",

  // Send
  "paperplane.fill": "send",

  // Code
  "chevron.left.forwardslash.chevron.right": "code",

  // Chevron
  "chevron.right": "chevron-right",
  "chevron.left": "chevron-left",

  // Menu / sidebar
  "line.horizontal.3": "menu",
  "xmark": "close",
  "person.circle": "account-circle",
  "books.vertical": "menu-book",
  "gearshape": "settings",

  // Tabs
  "flame.fill": "local-fire-department",
"computerchip.fill": "memory", // cross-platform safe literal computer  "atom": "science",
  "leaf.fill": "eco",
  "function": "functions",
  "chart.bar.fill": "bar-chart",
  "paintbrush.fill": "brush",
   // ADD THESE
  "bubble.right": "chat-bubble-outline",
  "note.text": "description",
    "doc.fill": "description",

};

type IconSymbolName = keyof typeof MAPPING;

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
}) {
  const iconName = MAPPING[name] ?? "help-outline"; // fallback if missing

  return (
    <MaterialIcons
      name={iconName}
      size={size}
      color={color}
      style={style}
    />
  );
}