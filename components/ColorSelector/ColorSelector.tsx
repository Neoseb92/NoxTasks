import { HStack } from "@/components/ui/hstack";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import React from "react";
import { View } from "react-native";

type ColorOption = { hex: string; name: string };

type Props = {
  colors: ColorOption[];
  selectedColor: string;
  onSelectColor: (color: string) => void;
};

export function ColorSelector({ colors, selectedColor, onSelectColor }: Props) {
  return (
    <VStack space="sm">
      <Text style={{ color: "#C8C2B8", fontWeight: "400", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
        Color
      </Text>
      <HStack space="sm">
        {colors.map((c) => {
          const isSelected = selectedColor === c.hex;
          return (
            <Pressable
              key={c.hex}
              onPress={() => onSelectColor(c.hex)}
              style={{
                flex: 1,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                paddingVertical: 10,
                paddingHorizontal: 8,
                borderRadius: 12,
                backgroundColor: isSelected ? `${c.hex}18` : "#FFFFFF",
                borderWidth: 1,
                borderColor: isSelected ? c.hex : "#E8E2D9",
              }}
            >
              <View
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: c.hex,
                }}
              />
              <Text
                style={{
                  color: isSelected ? c.hex : "#9E9488",
                  fontWeight: isSelected ? "400" : "300",
                  fontSize: 11,
                  letterSpacing: 0.5,
                }}
              >
                {c.name}
              </Text>
            </Pressable>
          );
        })}
      </HStack>
    </VStack>
  );
}
