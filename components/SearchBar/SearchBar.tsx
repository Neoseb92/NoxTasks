import { IconSymbol } from "@/components/ui/icon-symbol";
import { Input, InputField, InputSlot } from "@/components/ui/input";
import { Pressable } from "@/components/ui/pressable";
import React from "react";
import { ActivityIndicator, Keyboard } from "react-native";

type Props = {
  query: string;
  setQuery: (q: string) => void;
  loading: boolean;
  hasQuery: boolean;
};

export function SearchBar({ query, setQuery, loading, hasQuery }: Props) {
  return (
    <Input
      variant="outline"
      size="xl"
      className="rounded-xl h-12 items-center"
      style={{ backgroundColor: "#FFFFFF", borderColor: "#E8E2D9" }}
    >
      <InputSlot className="pl-4 pr-2">
        <IconSymbol name="magnifyingglass" size={18} color="#C8C2B8" />
      </InputSlot>

      <InputField
        placeholder="Buscar tareas o proyectos..."
        placeholderTextColor="#C8C2B8"
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
        returnKeyType="search"
        onSubmitEditing={() => Keyboard.dismiss()}
        style={{ color: "#1C1915", fontWeight: "300", fontSize: 14 }}
      />

      <InputSlot className="pr-4">
        {loading ? (
          <ActivityIndicator size="small" color="#10B981" />
        ) : hasQuery ? (
          <Pressable onPress={() => setQuery("")}>
            <IconSymbol name="xmark.circle.fill" size={18} color="#C8C2B8" />
          </Pressable>
        ) : null}
      </InputSlot>
    </Input>
  );
}
