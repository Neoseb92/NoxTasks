import { Stack, useLocalSearchParams } from "expo-router";
import React from "react";
import { ActivityIndicator, FlatList, TouchableOpacity, View } from "react-native";

import { Fab } from "@/components/ui/fab";
import { HStack } from "@/components/ui/hstack";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Text } from "@/components/ui/text";

import { ListHeaderBanner } from "@/components/ListHeaderBanner/ListHeaderBanner";
import { TaskRow } from "@/components/TaskRow/TaskRow";
import { useListDetails } from "@/hooks/useListDetails";

export default function ListDetailScreen() {
  const { id, title } = useLocalSearchParams<{ id: string; title: string }>();

  const {
    list,
    tasks,
    loading,
    listColor,
    completedCount,
    progress,
    handleToggle,
    handleDeleteTask,
    handleDeleteList,
    handleEditList,
    handleEditTask,
    handleCreateTask,
  } = useListDetails(id);

  return (
    <View style={{ flex: 1, backgroundColor: "#F8F5F0" }}>
      <Stack.Screen
        options={{
          headerBackTitle: "Volver",
          headerTitle: list?.title || title || "Tareas",
          headerShadowVisible: false,
          headerStyle: { backgroundColor: "#F8F5F0" },
          headerTintColor: "#9E9488",
          headerTitleStyle: { color: "#1C1915", fontWeight: "300", fontSize: 16 },
          headerRight: () => (
            <HStack space="md" className="mr-2 items-center">
              <TouchableOpacity onPress={handleEditList} style={{ padding: 8 }}>
                <IconSymbol name="pencil" size={18} color="#C8C2B8" />
              </TouchableOpacity>
              <TouchableOpacity onPress={handleDeleteList} style={{ padding: 8 }}>
                <IconSymbol name="trash" size={18} color="#EF4444" />
              </TouchableOpacity>
            </HStack>
          ),
        }}
      />

      {loading && tasks.length === 0 ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color={listColor} />
          <Text style={{ color: "#9E9488", fontWeight: "300", marginTop: 12 }}>
            Cargando tareas...
          </Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
          ListHeaderComponent={
            <ListHeaderBanner
              title={list?.title || title || "Tareas"}
              category={list?.category}
              description={list?.description}
              listColor={listColor}
              progress={progress}
              activeTasksCount={tasks.length - completedCount}
            />
          }
          renderItem={({ item }) => (
            <TaskRow
              task={item}
              color={listColor}
              onToggle={handleToggle}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
            />
          )}
        />
      )}

      <Fab
        placement="bottom right"
        size="lg"
        className="mb-8 mr-5 rounded-full"
        style={{ backgroundColor: listColor }}
        onPress={handleCreateTask}
      >
        <IconSymbol name="plus" size={22} color="white" />
      </Fab>
    </View>
  );
}
