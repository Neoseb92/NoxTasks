import React from "react";
import { View } from "react-native";

import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";

type Props = {
  title: string;
  category?: string;
  description?: string;
  listColor: string;
  progress: number;
  activeTasksCount: number;
};

export function ListHeaderBanner({ title, category = "LISTA", description, listColor, progress, activeTasksCount }: Props) {
  return (
    <VStack style={{ paddingBottom: 20, paddingTop: 12 }}>
      <View
        style={{
          backgroundColor: listColor + "12",
          borderRadius: 16,
          padding: 20,
          borderWidth: 1,
          borderColor: listColor + "25",
          marginBottom: 16,
        }}
      >
        {/* category badge */}
        <View
          style={{
            alignSelf: "flex-start",
            backgroundColor: listColor + "18",
            borderRadius: 6,
            paddingHorizontal: 8,
            paddingVertical: 3,
            marginBottom: 10,
          }}
        >
          <Text style={{ color: listColor, fontWeight: "400", fontSize: 9, letterSpacing: 2, textTransform: "uppercase" }}>
            {category}
          </Text>
        </View>

        <Text style={{ color: "#1C1915", fontWeight: "200", fontSize: 22, lineHeight: 32, letterSpacing: -0.5, marginBottom: 4 }}>
          {title}
        </Text>

        {description ? (
          <Text style={{ color: "#9E9488", fontWeight: "300", fontSize: 12, marginBottom: 16 }}>
            {description}
          </Text>
        ) : (
          <View style={{ height: 16 }} />
        )}

        {/* slim progress */}
        <View style={{ height: 2, backgroundColor: listColor + "22", borderRadius: 2 }}>
          <View style={{ width: `${progress}%`, height: 2, backgroundColor: listColor, borderRadius: 2 }} />
        </View>
        <Text style={{ color: listColor, fontWeight: "300", fontSize: 11, textAlign: "right", marginTop: 6, opacity: 0.7 }}>
          {progress}% completado
        </Text>
      </View>

      {/* active tasks row */}
      <HStack className="justify-between items-center px-1">
        <Text style={{ color: "#C8C2B8", fontWeight: "400", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
          Tareas activas
        </Text>
        <View
          style={{
            backgroundColor: "#ECFDF5",
            borderRadius: 6,
            paddingHorizontal: 8,
            paddingVertical: 3,
          }}
        >
          <Text style={{ color: "#059669", fontWeight: "400", fontSize: 11 }}>
            {activeTasksCount} pendientes
          </Text>
        </View>
      </HStack>
    </VStack>
  );
}
