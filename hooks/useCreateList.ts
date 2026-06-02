import { IconSymbolName } from "@/components/ui/icon-symbol";
import { createList, updateList } from "@/services/listsService";
import { useAppStore } from "@/store/AppContext";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";

export const COLOR_OPTIONS = [
  "#2563EB",
  "#16A34A",
  "#DC2626",
  "#D97706",
  "#9333EA",
];
export const ICON_OPTIONS: IconSymbolName[] = [
  "book",
  "flask",
  "safari",
  "globe",
  "function",
  "cpu",
];

export function useCreateList() {
  const { dispatch } = useAppStore();
  const params = useLocalSearchParams();
  const isEditing = !!params.id;

  const [title, setTitle] = useState(params.title?.toString() ?? "");
  const [description, setDescription] = useState(
    params.description?.toString() ?? "",
  );

  const [selectedColor, setSelectedColor] = useState(
    params.color?.toString() ?? COLOR_OPTIONS[0],
  );

  const [selectedIcon, setSelectedIcon] = useState<IconSymbolName>(
    (params.icon?.toString() as IconSymbolName) ?? ICON_OPTIONS[0],
  );

  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) return;

    try {
      setLoading(true);
      const listData = {
        title: title.trim(),
        description: description.trim(),
        color: selectedColor,
        icon: selectedIcon,
      };

      if (isEditing) {
        const updatedList = await updateList(params.id as string, listData);
        dispatch({ type: "UPDATE_LIST", payload: updatedList });
      } else {
        const newList = await createList(listData);
        dispatch({ type: "ADD_LIST", payload: newList });
      }

      router.back();
    } catch (error) {
      console.error("Error al guardar:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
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
  };
}
