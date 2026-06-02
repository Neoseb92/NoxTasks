import { HStack } from "@/components/ui/hstack";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Priority } from "@/types/Task";
import React from "react";

const PRIORITIES = [
  { value: "low", label: "Normal", color: "#059669", bgActive: "#ECFDF5", borderActive: "#A7F3D0" },
  { value: "medium", label: "Importante", color: "#D97706", bgActive: "#FFFBEB", borderActive: "#FDE68A" },
  { value: "high", label: "Urgente", color: "#EF4444", bgActive: "#FEF2F2", borderActive: "#FECACA" },
];

type Props = {
  priority: Priority;
  setPriority: (priority: Priority) => void;
};

export function PrioritySelector({ priority, setPriority }: Props) {
  return (
    <VStack space="sm" style={{ marginBottom: 8 }}>
      <Text style={{ color: "#C8C2B8", fontWeight: "400", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
        Prioridad
      </Text>
      <HStack space="sm">
        {PRIORITIES.map((p) => {
          const isActive = priority === p.value;
          return (
            <Pressable
              key={p.value}
              onPress={() => setPriority(p.value as Priority)}
              style={{
                flex: 1,
                paddingVertical: 12,
                borderRadius: 12,
                alignItems: "center",
                backgroundColor: isActive ? p.bgActive : "#FFFFFF",
                borderWidth: 1,
                borderColor: isActive ? p.borderActive : "#E8E2D9",
              }}
            >
              <Text style={{ color: isActive ? p.color : "#9E9488", fontWeight: "300", fontSize: 13 }}>
                {p.label}
              </Text>
            </Pressable>
          );
        })}
      </HStack>
    </VStack>
  );
}
