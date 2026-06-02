import { router } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  SafeAreaView,
  View,
} from "react-native";

import { Fab } from "@/components/ui/fab";
import { HStack } from "@/components/ui/hstack";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";

import TaskListCard from "@/components/TaskListCard/TaskListCard";
import { useDashboard } from "@/hooks/useDashboard";

export default function HomeScreen() {
  const { userInitial, lists, loading, refreshing, onRefresh } =
    useDashboard();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8F5F0" }}>
      {/* header */}
      <HStack
        className="justify-between items-center px-5 pt-4 pb-3"
        style={{ borderBottomWidth: 1, borderBottomColor: "#E8E2D9" }}
      >
        <HStack space="sm" className="items-center">
          <IconSymbol name="moon.fill" size={18} color="#10B981" />
          <Text style={{ color: "#1C1915", fontWeight: "300", fontSize: 17, letterSpacing: 4 }}>
            NOX TASKS
          </Text>
        </HStack>
        <Pressable onPress={() => router.push("/profile-modal")}>
          <View
            style={{
              width: 34,
              height: 34,
              borderRadius: 17,
              backgroundColor: "#ECFDF5",
              borderWidth: 1,
              borderColor: "#A7F3D0",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ color: "#059669", fontWeight: "400", fontSize: 13 }}>
              {userInitial}
            </Text>
          </View>
        </Pressable>
      </HStack>

      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#10B981" />
          <Text style={{ color: "#9E9488", fontWeight: "300", marginTop: 12 }}>
            Cargando...
          </Text>
        </View>
      ) : (
        <FlatList
          data={lists}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ gap: 12, paddingHorizontal: 20 }}
          contentContainerStyle={{ paddingBottom: 100 }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#10B981"
              colors={["#10B981"]}
            />
          }
          ListHeaderComponent={
            <VStack space="lg" style={{ paddingHorizontal: 20, paddingBottom: 8 }}>
              <VStack space="xs" style={{ marginTop: 28, marginBottom: 8 }}>
                <Text style={{ color: "#1C1915", fontWeight: "200", fontSize: 34, lineHeight: 48, letterSpacing: -0.5 }}>
                  Your tasks
                </Text>
                <Text style={{ color: "#9E9488", fontWeight: "300", fontSize: 14 }}>
                  Organize yourself.
                </Text>
              </VStack>

              <Text style={{ color: "#C8C2B8", fontWeight: "400", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
                Mis listas
              </Text>
            </VStack>
          }
          ListEmptyComponent={
            <View style={{ alignItems: "center", justifyContent: "center", paddingTop: 40, paddingBottom: 80, paddingHorizontal: 20 }}>
              <IconSymbol name="tray" size={40} color="#D9D4CB" />
              <Text style={{ color: "#C8C2B8", fontWeight: "300", textAlign: "center", marginTop: 16, fontSize: 13 }}>
                Sin listas aun.{"\n"}Toca + para crear una.
              </Text>
            </View>
          }
          renderItem={({ item }) => <TaskListCard item={item} />}
        />
      )}

      <Fab
        placement="bottom right"
        size="lg"
        className="mb-20 mr-5 rounded-full"
        style={{ backgroundColor: "#10B981" }}
        onPress={() => router.push("/modal")}
      >
        <IconSymbol name="plus" size={22} color="white" />
      </Fab>
    </SafeAreaView>
  );
}
