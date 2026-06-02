import React from "react";
import { FlatList, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";

import { SearchBar } from "@/components/SearchBar/SearchBar";
import { SearchEmptyState } from "@/components/SearchEmptyState/SearchEmptyState";
import TaskListCard from "@/components/TaskListCard/TaskListCard";
import { TaskRow } from "@/components/TaskRow/TaskRow";
import { useSearch } from "@/hooks/useSearch";

export default function SearchScreen() {
  const {
    query,
    setQuery,
    lists,
    tasks,
    loading,
    hasResults,
    hasQuery,
    handleToggleTask,
    handleDeleteTask,
    handleEditTask,
  } = useSearch();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8F5F0" }} edges={["top"]}>
      <VStack
        style={{
          paddingHorizontal: 20,
          paddingTop: 16,
          paddingBottom: 12,
          borderBottomWidth: 1,
          borderBottomColor: "#E8E2D9",
        }}
        space="md"
      >
        <Text style={{ color: "#1C1915", fontWeight: "200", fontSize: 28, lineHeight: 40, letterSpacing: -0.5 }}>
          Buscar
        </Text>
        <SearchBar
          query={query}
          setQuery={setQuery}
          loading={loading}
          hasQuery={hasQuery}
        />
      </VStack>

      <FlatList
        data={[]}
        renderItem={null}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40, paddingTop: 16 }}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <VStack space="2xl">
            <SearchEmptyState
              hasQuery={hasQuery}
              loading={loading}
              hasResults={hasResults}
              query={query}
            />

            {lists.length > 0 && (
              <VStack space="sm">
                <HStack className="justify-between items-center mb-2">
                  <Text style={{ color: "#C8C2B8", fontWeight: "400", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
                    Listas encontradas
                  </Text>
                  <View
                    style={{
                      backgroundColor: "#ECFDF5",
                      paddingHorizontal: 8,
                      paddingVertical: 3,
                      borderRadius: 6,
                    }}
                  >
                    <Text style={{ color: "#10B981", fontWeight: "400", fontSize: 11 }}>
                      {lists.length}
                    </Text>
                  </View>
                </HStack>
                {lists.map((item) => (
                  <TaskListCard key={item.id} item={item} />
                ))}
              </VStack>
            )}

            {tasks.length > 0 && (
              <VStack space="sm">
                <HStack className="justify-between items-center mb-2">
                  <Text style={{ color: "#C8C2B8", fontWeight: "400", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
                    Tareas encontradas
                  </Text>
                  <View
                    style={{
                      backgroundColor: "#ECFDF5",
                      paddingHorizontal: 8,
                      paddingVertical: 3,
                      borderRadius: 6,
                    }}
                  >
                    <Text style={{ color: "#10B981", fontWeight: "400", fontSize: 11 }}>
                      {tasks.length}
                    </Text>
                  </View>
                </HStack>
                {tasks.map((item) => (
                  <TaskRow
                    key={item.id}
                    task={item}
                    color="#10B981"
                    onToggle={() => handleToggleTask(item)}
                    onEdit={() => handleEditTask(item)}
                    onDelete={() => handleDeleteTask(item)}
                  />
                ))}
              </VStack>
            )}
          </VStack>
        }
      />
    </SafeAreaView>
  );
}
