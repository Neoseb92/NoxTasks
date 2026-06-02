import React from "react";
import { Alert, Platform, TouchableOpacity, View } from "react-native";

import { HStack } from "@/components/ui/hstack";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";

import { Task } from "@/types/Task";

type TaskRowProps = {
  task: Task;
  color: string;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
};

export function TaskRow({ task, color, onToggle, onEdit, onDelete }: TaskRowProps) {
  const handleMenu = () => {
    if (Platform.OS === "web") {
      const wantsToEdit = window.confirm(
        `¿Quieres editar "${task.title}"?\n\n(Dale Cancelar si prefieres eliminarla)`,
      );
      if (wantsToEdit) {
        onEdit(task);
      } else {
        const wantsToDelete = window.confirm("¿Estas seguro de que quieres eliminarla?");
        if (wantsToDelete) onDelete(task);
      }
    } else {
      Alert.alert(task.title, "Elige una accion", [
        { text: "Editar", onPress: () => onEdit(task) },
        { text: "Eliminar", style: "destructive", onPress: () => onDelete(task) },
        { text: "Cancelar", style: "cancel" },
      ]);
    }
  };

  return (
    <HStack
      className="rounded-xl p-4 mb-3 items-center"
      style={{
        backgroundColor: task.completed ? "#F8F5F0" : "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E8E2D9",
      }}
    >
      {/* thin left accent */}
      <View
        style={{
          backgroundColor: task.completed ? "#10B981" + "44" : color + "55",
          width: 2,
          position: "absolute",
          left: 0,
          top: 10,
          bottom: 10,
          borderTopRightRadius: 2,
          borderBottomRightRadius: 2,
        }}
      />

      {/* checkbox */}
      <Pressable
        onPress={() => onToggle(task.id)}
        style={{
          width: 22,
          height: 22,
          borderRadius: 6,
          borderWidth: 1,
          borderColor: task.completed ? "#10B981" : "#D9D4CB",
          backgroundColor: task.completed ? "#10B981" : "transparent",
          alignItems: "center",
          justifyContent: "center",
          marginRight: 12,
          marginLeft: 8,
        }}
      >
        {task.completed && <IconSymbol name="checkmark" size={13} color="#fff" />}
      </Pressable>

      <VStack className="flex-1">
        <Text
          style={{
            color: task.completed ? "#C8C2B8" : "#1C1915",
            fontWeight: "300",
            fontSize: 14,
            textDecorationLine: task.completed ? "line-through" : "none",
          }}
          numberOfLines={1}
        >
          {task.title}
        </Text>
        {task.description ? (
          <Text
            style={{ color: "#9E9488", fontWeight: "300", fontSize: 11, marginTop: 2 }}
            numberOfLines={1}
          >
            {task.description}
          </Text>
        ) : null}
      </VStack>

      <TouchableOpacity onPress={handleMenu} style={{ padding: 8 }}>
        <IconSymbol name="ellipsis" size={18} color="#D9D4CB" />
      </TouchableOpacity>
    </HStack>
  );
}
