import { router } from "expo-router";
import React from "react";
import { Pressable, TouchableOpacity, View } from "react-native";

import { IconSymbol, IconSymbolName } from "@/components/ui/icon-symbol";
import { Text } from "@/components/ui/text";

import { useAppStore } from "@/store/AppContext";
import { TaskList } from "@/types/TaskList";

function ListIcon({ iconId, color, size = 28 }: { iconId: string; color: string; size?: number }) {
  const name = (iconId as IconSymbolName) || "book";
  return <IconSymbol name={name} size={size} color={color} />;
}

type Props = { item: TaskList };

export default function TaskListCard({ item }: Props) {
  const { state } = useAppStore();

  const handlePress = () => {
    router.push({ pathname: "/lists/[id]", params: { id: item.id, title: item.title } });
  };

  const handleEdit = () => {
    router.push({
      pathname: "/modal",
      params: { id: item.id, title: item.title, description: item.description, color: item.color, icon: item.icon },
    });
  };

  const listTasks = state.tasksByList[item.id] || [];
  const taskCount = listTasks.length;
  const completedCount = listTasks.filter((task) => task.completed).length;
  const percentage = taskCount > 0 ? Math.round((completedCount / taskCount) * 100) : 0;
  const color = item.color ?? "#10B981";

  return (
    <Pressable
      onPress={handlePress}
      style={{
        flex: 1,
        borderRadius: 16,
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E8E2D9",
        marginBottom: 12,
      }}
    >
      {/* colored top section */}
      <View
        style={{
          height: 82,
          backgroundColor: color + "15",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <ListIcon iconId={item.icon} color={color} size={28} />

        <TouchableOpacity
          onPress={handleEdit}
          style={{ position: "absolute", top: 8, right: 8, padding: 4 }}
          hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
        >
          <IconSymbol name="pencil" size={12} color={color + "88"} />
        </TouchableOpacity>
      </View>

      {/* content */}
      <View style={{ padding: 12 }}>
        <Text
          style={{ color: "#1C1915", fontWeight: "300", fontSize: 13, marginBottom: 10 }}
          numberOfLines={1}
        >
          {item.title}
        </Text>

        {/* slim progress track */}
        <View style={{ height: 2, backgroundColor: "#F2EDE4", borderRadius: 2, marginBottom: 6 }}>
          <View style={{ width: `${percentage}%`, height: 2, backgroundColor: color, borderRadius: 2 }} />
        </View>

        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={{ color: "#C8C2B8", fontSize: 10, fontWeight: "300" }}>
            {completedCount}/{taskCount} tasks
          </Text>
          <Text style={{ color, fontSize: 10, fontWeight: "400" }}>
            {percentage}%
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
