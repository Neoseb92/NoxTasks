import DateTimePicker from "@react-native-community/datetimepicker";
import React, { createElement } from "react";
import { Platform, View } from "react-native";

import { HStack } from "@/components/ui/hstack";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";

type Props = {
  dueDate: Date | null;
  setDueDate: (date: Date | null) => void;
  showPicker: boolean;
  setShowPicker: (show: boolean) => void;
  formattedDate: string;
  handleDateChange: (event: any, selectedDate?: Date) => void;
};

export function TaskDatePicker({
  dueDate,
  setDueDate,
  showPicker,
  setShowPicker,
  formattedDate,
  handleDateChange,
}: Props) {
  return (
    <VStack space="sm">
      <Text style={{ color: "#C8C2B8", fontWeight: "400", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
        Fecha de entrega
      </Text>
      <HStack space="sm" className="items-center">
        <Pressable
          onPress={() => setShowPicker(!showPicker)}
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#FFFFFF",
            borderWidth: 1,
            borderColor: "#E8E2D9",
            paddingHorizontal: 14,
            paddingVertical: 12,
            borderRadius: 12,
            gap: 8,
          }}
        >
          <IconSymbol name="calendar" size={16} color="#10B981" />
          <Text style={{ color: "#1C1915", fontWeight: "300", fontSize: 14, textTransform: "capitalize" }}>
            {formattedDate}
          </Text>
        </Pressable>

        {dueDate && (
          <Pressable
            onPress={() => setDueDate(null)}
            style={{
              padding: 12,
              backgroundColor: "#FEF2F2",
              borderRadius: 12,
              borderWidth: 1,
              borderColor: "#FECACA",
            }}
          >
            <IconSymbol name="trash" size={16} color="#EF4444" />
          </Pressable>
        )}
      </HStack>

      {showPicker &&
        (Platform.OS === "web" ? (
          createElement("input", {
            type: "date",
            min: new Date().toISOString().split("T")[0],
            value: dueDate ? dueDate.toISOString().substring(0, 19) : null,
            onChange: (e: any) => {
              const val = e.target.value;
              if (val) setDueDate(new Date(`${val}T12:00:00`));
              setShowPicker(false);
            },
            style: {
              padding: "12px",
              borderRadius: "12px",
              border: "1px solid #E8E2D9",
              backgroundColor: "#FFFFFF",
              color: "#1C1915",
              marginTop: "8px",
              fontSize: "14px",
              fontWeight: "300",
              outline: "none",
            },
          })
        ) : (
          <View style={{ backgroundColor: "#FFFFFF", borderRadius: 12, overflow: "hidden", marginTop: 8, borderWidth: 1, borderColor: "#E8E2D9" }}>
            <DateTimePicker
              value={dueDate || new Date()}
              minimumDate={new Date()}
              mode="date"
              display={Platform.OS === "ios" ? "inline" : "default"}
              onChange={handleDateChange}
              themeVariant="light"
            />
          </View>
        ))}
    </VStack>
  );
}
