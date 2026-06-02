import { router } from "expo-router";
import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";

import { Alert, AlertText } from "@/components/ui/alert";
import { Button, ButtonSpinner, ButtonText } from "@/components/ui/button";
import { FormControl, FormControlLabel, FormControlLabelText } from "@/components/ui/form-control";
import { HStack } from "@/components/ui/hstack";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Input, InputField } from "@/components/ui/input";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";

import { PrioritySelector } from "@/components/PrioritySelector/PrioritySelector";
import { TaskDatePicker } from "@/components/TaskDatePicker/TaskDatePicker";
import { useTaskModal } from "@/hooks/useTaskModal";

export default function TaskModal() {
  const {
    isEditing, title, setTitle, description, setDescription,
    priority, setPriority, dueDate, setDueDate, showPicker, setShowPicker,
    loading, error, formattedDate, handleDateChange, handleSubmit,
  } = useTaskModal();

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#F8F5F0" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <HStack
        className="items-center justify-between px-5 py-4"
        style={{ borderBottomWidth: 1, borderBottomColor: "#E8E2D9", backgroundColor: "#F8F5F0" }}
      >
        <Pressable onPress={() => router.back()}>
          <IconSymbol name="xmark" size={18} color="#C8C2B8" />
        </Pressable>
        <Text style={{ color: "#1C1915", fontWeight: "300", fontSize: 15 }}>
          {isEditing ? "Editar tarea" : "Nueva tarea"}
        </Text>
        <View style={{ width: 28 }} />
      </HStack>

      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1, padding: 20 }}
      >
        <VStack space="xl">
          {error && (
            <Alert action="error" variant="solid" className="rounded-xl">
              <IconSymbol name="exclamationmark.circle" size={18} color="#FFF" />
              <AlertText className="text-white text-sm ml-2 font-medium">{error}</AlertText>
            </Alert>
          )}

          <FormControl isRequired>
            <FormControlLabel className="mb-2">
              <FormControlLabelText style={{ color: "#C8C2B8", fontWeight: "400", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
                TITULO
              </FormControlLabelText>
            </FormControlLabel>
            <Input
              variant="outline"
              size="lg"
              className="rounded-xl"
              style={{ backgroundColor: "#FFFFFF", borderColor: "#E8E2D9" }}
            >
              <InputField
                value={title}
                onChangeText={setTitle}
                placeholder="Ej. Resolver la guia"
                placeholderTextColor="#C8C2B8"
                autoFocus={!isEditing}
                style={{ color: "#1C1915", fontWeight: "300" }}
              />
            </Input>
          </FormControl>

          <TaskDatePicker
            dueDate={dueDate}
            setDueDate={setDueDate}
            showPicker={showPicker}
            setShowPicker={setShowPicker}
            formattedDate={formattedDate}
            handleDateChange={handleDateChange}
          />

          <FormControl>
            <FormControlLabel className="mb-2">
              <FormControlLabelText style={{ color: "#C8C2B8", fontWeight: "400", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
                DESCRIPCION
              </FormControlLabelText>
            </FormControlLabel>
            <Input
              variant="outline"
              className="rounded-xl"
              style={{ backgroundColor: "#FFFFFF", borderColor: "#E8E2D9", minHeight: 100, alignItems: "flex-start" }}
            >
              <InputField
                value={description}
                onChangeText={setDescription}
                placeholder="Detalles..."
                placeholderTextColor="#C8C2B8"
                multiline
                textAlignVertical="top"
                className="pt-3 h-full"
                style={{ color: "#1C1915", fontWeight: "300" }}
              />
            </Input>
          </FormControl>

          <PrioritySelector priority={priority} setPriority={setPriority} />

          <View className="flex-1" />

          <Button
            onPress={handleSubmit}
            isDisabled={loading || !title.trim()}
            size="lg"
            className="rounded-xl h-14 mt-4"
            style={{ backgroundColor: "#10B981" }}
          >
            {loading ? (
              <ButtonSpinner color="white" />
            ) : (
              <ButtonText style={{ color: "white", fontWeight: "500", fontSize: 15 }}>
                {isEditing ? "Guardar cambios" : "Añadir tarea"}
              </ButtonText>
            )}
          </Button>
        </VStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
