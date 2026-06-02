import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Task } from "@/types/Task";
import React from "react";
import { View } from "react-native";

type Props = { task: Task };

export function DueTodayItem({ task }: Props) {
  const isUrgent = task.priority === "high";

  const timeLabel = task.dueDate
    ? new Date(task.dueDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "All day";

  return (
    <HStack
      className="rounded-xl p-3 mb-2 items-center justify-between"
      style={{ backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E8E2D9" }}
    >
      <HStack space="sm" className="items-center flex-1">
        <View
          style={{
            width: 6,
            height: 6,
            borderRadius: 3,
            backgroundColor: isUrgent ? "#EF4444" : "#10B981",
          }}
        />
        <Text
          style={{ color: "#6B635A", fontWeight: "300", fontSize: 13 }}
          numberOfLines={1}
        >
          {task.title}
        </Text>
      </HStack>

      <Text style={{ color: isUrgent ? "#EF4444" : "#C8C2B8", fontWeight: "300", fontSize: 11 }}>
        {timeLabel}
      </Text>
    </HStack>
  );
}
