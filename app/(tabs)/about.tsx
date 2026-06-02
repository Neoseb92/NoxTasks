import React from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAbout } from "@/hooks/useAbout";

import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";

const PROJECT_TAGS = ["REACT NATIVE", "QUARKUS", "GOOGLE CLOUD", "MYSQL"];

export default function AboutScreen() {
  // hook sigue intacto — solo no usamos sus datos en esta pantalla simplificada
  useAbout();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8F5F0" }} edges={["top"]}>
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 60 }}
        showsVerticalScrollIndicator={false}
      >
        <Text
          style={{
            color: "#1C1915",
            fontWeight: "200",
            fontSize: 30,
            lineHeight: 44,
            letterSpacing: -0.5,
            marginTop: 8,
            marginBottom: 28,
          }}
        >
          About
        </Text>

        {/* solo seccion proyecto */}
        <Text
          style={{
            color: "#C8C2B8",
            fontWeight: "400",
            fontSize: 10,
            letterSpacing: 2,
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          Proyecto
        </Text>

        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: 20,
            borderWidth: 1,
            borderColor: "#E8E2D9",
          }}
        >
          <Text
            style={{
              color: "#6B635A",
              fontWeight: "300",
              fontSize: 14,
              lineHeight: 22,
              marginBottom: 20,
            }}
          >
            <Text style={{ color: "#10B981", fontWeight: "400" }}>Nox</Text> es una app mobile de gestión de tareas construida para practicar React Native, Quarkus y Google Cloud.
          </Text>

          <HStack className="flex-wrap" style={{ gap: 8 }}>
            {PROJECT_TAGS.map((tag) => (
              <View
                key={tag}
                style={{
                  backgroundColor: "#F8F5F0",
                  borderWidth: 1,
                  borderColor: "#E8E2D9",
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 8,
                }}
              >
                <Text
                  style={{
                    color: "#9E9488",
                    fontWeight: "400",
                    fontSize: 10,
                    letterSpacing: 1,
                  }}
                >
                  {tag}
                </Text>
              </View>
            ))}
          </HStack>
        </View>

        <Text
          style={{
            color: "#D9D4CB",
            fontWeight: "300",
            fontSize: 11,
            textAlign: "center",
            marginTop: 40,
          }}
        >
          Nox © 2026 — v1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
