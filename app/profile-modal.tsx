import { router } from "expo-router";
import React from "react";
import { View } from "react-native";

import { HStack } from "@/components/ui/hstack";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { useProfile } from "@/hooks/useProfile";

export default function ProfileModal() {
  const { userInitial, displayName, email, handleLogout } = useProfile();

  return (
    <View style={{ flex: 1, backgroundColor: "#F8F5F0", padding: 20 }}>
      <HStack className="justify-end mb-6">
        <Pressable
          onPress={() => router.back()}
          style={{
            padding: 8,
            backgroundColor: "#FFFFFF",
            borderRadius: 20,
            borderWidth: 1,
            borderColor: "#E8E2D9",
          }}
        >
          <IconSymbol name="xmark" size={18} color="#C8C2B8" />
        </Pressable>
      </HStack>

      <VStack space="2xl">
        {/* user card */}
        <HStack
          space="md"
          className="items-center p-4 rounded-2xl"
          style={{ backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E8E2D9" }}
        >
          <View
            style={{
              width: 52,
              height: 52,
              borderRadius: 26,
              backgroundColor: "#ECFDF5",
              borderWidth: 1,
              borderColor: "#A7F3D0",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ color: "#059669", fontWeight: "400", fontSize: 20 }}>
              {userInitial}
            </Text>
          </View>
          <VStack className="flex-1">
            <Text style={{ color: "#1C1915", fontWeight: "300", fontSize: 16 }}>
              {displayName}
            </Text>
            <Text style={{ color: "#9E9488", fontWeight: "300", fontSize: 12 }}>
              {email}
            </Text>
          </VStack>
        </HStack>

        {/* solo cerrar sesion */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            borderWidth: 1,
            borderColor: "#E8E2D9",
            overflow: "hidden",
          }}
        >
          <Pressable
            style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 16 }}
            onPress={handleLogout}
          >
            <HStack space="md" className="items-center">
              <IconSymbol name="rectangle.portrait.and.arrow.right" size={18} color="#EF4444" />
              <Text style={{ color: "#EF4444", fontWeight: "300", fontSize: 14 }}>
                Cerrar Sesion
              </Text>
            </HStack>
          </Pressable>
        </View>
      </VStack>
    </View>
  );
}
