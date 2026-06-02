import { IconSymbol } from "@/components/ui/icon-symbol";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import React from "react";

type Props = {
  hasQuery: boolean;
  loading: boolean;
  hasResults: boolean;
  query: string;
};

export function SearchEmptyState({ hasQuery, loading, hasResults, query }: Props) {
  if (!hasQuery) {
    return (
      <VStack className="items-center justify-center pt-20" space="md">
        <IconSymbol name="magnifyingglass" size={36} color="#E8E2D9" />
        <Text style={{ color: "#C8C2B8", fontWeight: "300", fontSize: 13, textAlign: "center" }}>
          Encuentra tus listas, tareas y proyectos.
        </Text>
      </VStack>
    );
  }

  if (hasQuery && !loading && !hasResults) {
    return (
      <VStack className="items-center justify-center pt-20" space="md">
        <IconSymbol name="tray" size={36} color="#E8E2D9" />
        <Text style={{ color: "#C8C2B8", fontWeight: "300", fontSize: 13, textAlign: "center" }}>
          Sin resultados para "{query}"
        </Text>
      </VStack>
    );
  }

  return null;
}
