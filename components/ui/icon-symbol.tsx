// Fallback for using MaterialIcons on Android and web.
// On iOS, icon-symbol.ios.tsx renders native SF Symbols via expo-symbols.
//
// To add a new icon:
//  1. Find the SF Symbol name at https://developer.apple.com/sf-symbols/
//  2. Find the matching Material Icon at https://icons.expo.fyi
//  3. Add the mapping below (SF Symbol name → Material Icon name)

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolViewProps, SymbolWeight } from "expo-symbols";
import { ComponentProps } from "react";
import { OpaqueColorValue, type StyleProp, type TextStyle } from "react-native";

type IconMapping = Record<
  SymbolViewProps["name"],
  ComponentProps<typeof MaterialIcons>["name"]
>;
type IconSymbolName = keyof typeof MAPPING;

const MAPPING = {
  // ── Navigation / Tab bar ──────────────────────────────────────────────────
  "house.fill": "home",
  magnifyingglass: "search",
  "info.circle": "info",

  // ── Common actions ────────────────────────────────────────────────────────
  plus: "add",
  "plus.circle.fill": "add-circle",
  xmark: "close",
  "xmark.circle.fill": "cancel",
  checkmark: "check",
  "checkmark.circle": "check-circle-outline",
  "checkmark.circle.fill": "check-circle",
  ellipsis: "more-horiz",
  "ellipsis.vertical": "more-vert",
  "arrow.right": "arrow-forward",
  "chevron.right": "chevron-right",
  "chevron.left.forwardslash.chevron.right": "code",
  gear: "settings",
  pencil: "edit",

  // ── Auth / User ───────────────────────────────────────────────────────────
  "person.fill": "person",
  "person.circle": "account-circle",
  envelope: "mail-outline",
  lock: "lock-outline",
  eye: "visibility",
  "eye.slash": "visibility-off",
  "rectangle.portrait.and.arrow.right": "logout",

  // ── Night / Branding ─────────────────────────────────────────────────────
  "moon.fill": "nights-stay",
  "moon.stars": "nights-stay",

  // ── Minimalist list icons ─────────────────────────────────────────────────
  "star.fill": "star",
  "heart.fill": "favorite",
  "flag.fill": "flag",
  "bookmark.fill": "bookmark",

  // ── Content / Library ─────────────────────────────────────────────────────
  book: "menu-book",
  "book.fill": "menu-book",
  flask: "science",
  safari: "explore",
  globe: "language",
  function: "functions",
  "paperplane.fill": "send",

  // ── Status / Feedback ─────────────────────────────────────────────────────
  "exclamationmark.circle": "error-outline",
  "exclamationmark.triangle": "warning-amber",
  circle: "radio-button-unchecked",
  trash: "delete-outline",
  "cloud.slash": "cloud-off",
  tray: "inbox",
  "checkmark.square": "check-box-outline-blank",

  // ── Dates / Time ─────────────────────────────────────────────────────────
  calendar: "event",

  // ── About / Meta ─────────────────────────────────────────────────────────
  cpu: "memory",
  paintpalette: "palette",
  "bubble.left.and.bubble.right": "chat",
  "square.3.layers.3d": "layers",
} as const;

/**
 * Cross-platform icon component.
 * Uses native SF Symbols on iOS (icon-symbol.ios.tsx) and Material Icons on Android/web.
 * Icon `name`s follow the SF Symbols naming convention.
 *
 * @example
 * <IconSymbol name="plus" size={24} color="#2563EB" />
 */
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
  weight?: SymbolWeight;
}) {
  return (
    <MaterialIcons
      color={color}
      size={size}
      name={MAPPING[name]}
      style={style}
    />
  );
}

export type { IconSymbolName };
