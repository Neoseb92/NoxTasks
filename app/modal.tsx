import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";

import { Button, ButtonSpinner, ButtonText } from "@/components/ui/button";
import { Input, InputField } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";

import { ColorSelector } from "@/components/ColorSelector/ColorSelector";
import { IconSelector } from "@/components/IconSelector/IconSelector";
import { useCreateList } from "@/hooks/useCreateList";
import { IconSymbolName } from "@/components/ui/icon-symbol";

// 4 colores nuevos acordes al estilo Nox/crema
const NOX_COLORS = [
  { hex: "#5B8A6E", name: "Sage" },
  { hex: "#A0616A", name: "Rose" },
  { hex: "#6B7BA4", name: "Slate" },
  { hex: "#C49A52", name: "Gold" },
];

// 4 iconos minimalistas/cotidianos
const NOX_ICONS: { name: IconSymbolName; label: string }[] = [
  { name: "star.fill", label: "Estrella" },
  { name: "heart.fill", label: "Corazon" },
  { name: "flag.fill", label: "Meta" },
  { name: "bookmark.fill", label: "Marca" },
];

export default function CreateListModal() {
  const {
    isEditing,
    title,
    setTitle,
    description,
    setDescription,
    selectedColor,
    setSelectedColor,
    selectedIcon,
    setSelectedIcon,
    loading,
    handleSave,
  } = useCreateList();

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#F8F5F0" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 28, paddingBottom: 48 }}
      >
        <VStack space="xl">
          <Text
            style={{
              color: "#1C1915",
              fontWeight: "200",
              fontSize: 26,
              lineHeight: 38,
              letterSpacing: -0.5,
            }}
          >
            {isEditing ? "Editar lista" : "Nueva lista"}
          </Text>

          <VStack space="sm">
            <Text style={{ color: "#C8C2B8", fontWeight: "400", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
              Titulo
            </Text>
            <Input
              variant="outline"
              size="md"
              className="rounded-xl"
              style={{ backgroundColor: "#FFFFFF", borderColor: "#E8E2D9" }}
            >
              <InputField
                value={title}
                onChangeText={setTitle}
                autoFocus
                placeholderTextColor="#C8C2B8"
                style={{ color: "#1C1915", fontWeight: "300" }}
              />
            </Input>
          </VStack>

          <VStack space="sm">
            <Text style={{ color: "#C8C2B8", fontWeight: "400", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
              Descripcion
            </Text>
            <Input
              variant="outline"
              size="md"
              className="rounded-xl"
              style={{ backgroundColor: "#FFFFFF", borderColor: "#E8E2D9" }}
            >
              <InputField
                value={description}
                onChangeText={setDescription}
                placeholderTextColor="#C8C2B8"
                style={{ color: "#1C1915", fontWeight: "300" }}
              />
            </Input>
          </VStack>

          <ColorSelector
            colors={NOX_COLORS}
            selectedColor={selectedColor}
            onSelectColor={setSelectedColor}
          />

          <IconSelector
            icons={NOX_ICONS}
            selectedIcon={selectedIcon}
            onSelectIcon={setSelectedIcon}
          />

          <View style={{ height: 4 }} />

          <Button
            size="lg"
            className="rounded-xl h-14"
            style={{ backgroundColor: "#10B981" }}
            onPress={handleSave}
            isDisabled={!title.trim() || loading}
          >
            {loading ? (
              <ButtonSpinner color="white" />
            ) : (
              <ButtonText style={{ color: "white", fontWeight: "500" }}>
                {isEditing ? "Actualizar" : "Crear"}
              </ButtonText>
            )}
          </Button>
        </VStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
