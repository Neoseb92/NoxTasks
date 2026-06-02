import { HStack } from "@/components/ui/hstack";
import { IconSymbol, IconSymbolName } from "@/components/ui/icon-symbol";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import React from "react";

type IconOption = { name: IconSymbolName; label: string };

type Props = {
  icons: IconOption[];
  selectedIcon: IconSymbolName;
  onSelectIcon: (icon: IconSymbolName) => void;
};

export function IconSelector({ icons, selectedIcon, onSelectIcon }: Props) {
  return (
    <VStack space="sm">
      <Text style={{ color: "#C8C2B8", fontWeight: "400", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
        Icono
      </Text>
      <HStack space="sm">
        {icons.map((icon) => {
          const isSelected = selectedIcon === icon.name;
          return (
            <Pressable
              key={icon.name}
              onPress={() => onSelectIcon(icon.name)}
              style={{
                flex: 1,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                paddingVertical: 10,
                paddingHorizontal: 8,
                borderRadius: 12,
                backgroundColor: isSelected ? "#ECFDF5" : "#FFFFFF",
                borderWidth: 1,
                borderColor: isSelected ? "#A7F3D0" : "#E8E2D9",
              }}
            >
              <IconSymbol
                name={icon.name}
                size={14}
                color={isSelected ? "#059669" : "#C8C2B8"}
              />
              <Text
                style={{
                  color: isSelected ? "#059669" : "#9E9488",
                  fontWeight: isSelected ? "400" : "300",
                  fontSize: 11,
                  letterSpacing: 0.5,
                }}
              >
                {icon.label}
              </Text>
            </Pressable>
          );
        })}
      </HStack>
    </VStack>
  );
}
