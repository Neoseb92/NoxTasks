import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button, ButtonSpinner, ButtonText } from "@/components/ui/button";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Input, InputField } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";

import { useLogin } from "@/hooks/useLogin";

export default function LoginScreen() {
  const { email, setEmail, password, setPassword, isLoading, errorMsg, handleLogin } = useLogin();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8F5F0" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: "center", paddingHorizontal: 32 }}
          keyboardShouldPersistTaps="handled"
        >
          <VStack space="xl" className="w-full max-w-[400px] self-center">
            {/* branding */}
            <VStack space="xs" className="mb-8 items-center">
              <View
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 32,
                  backgroundColor: "#ECFDF5",
                  borderWidth: 1,
                  borderColor: "#A7F3D0",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 20,
                }}
              >
                <IconSymbol name="moon.fill" size={28} color="#10B981" />
              </View>
              <Text style={{ color: "#1C1915", fontWeight: "200", fontSize: 30, lineHeight: 42, letterSpacing: 6 }}>
                NOX
              </Text>
              <Text style={{ color: "#9E9488", fontWeight: "300", fontSize: 13 }}>
                Inicia sesion para continuar
              </Text>
            </VStack>

            {/* formulario */}
            <VStack space="lg">
              <VStack space="xs">
                <Text style={{ color: "#C8C2B8", fontWeight: "400", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", marginLeft: 4 }}>
                  Correo electronico
                </Text>
                <Input
                  variant="outline"
                  size="xl"
                  className="rounded-xl h-14"
                  style={{ backgroundColor: "#FFFFFF", borderColor: "#E8E2D9" }}
                >
                  <InputField
                    placeholder="ejemplo@correo.com"
                    placeholderTextColor="#C8C2B8"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    className="px-4"
                    style={{ color: "#1C1915", fontWeight: "300" }}
                  />
                </Input>
              </VStack>

              <VStack space="xs">
                <Text style={{ color: "#C8C2B8", fontWeight: "400", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", marginLeft: 4 }}>
                  Contrasena
                </Text>
                <Input
                  variant="outline"
                  size="xl"
                  className="rounded-xl h-14"
                  style={{ backgroundColor: "#FFFFFF", borderColor: "#E8E2D9" }}
                >
                  <InputField
                    placeholder="••••••••"
                    placeholderTextColor="#C8C2B8"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    className="px-4"
                    style={{ color: "#1C1915", fontWeight: "300" }}
                  />
                </Input>
              </VStack>

              {errorMsg ? (
                <View
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: "#FEF2F2", borderWidth: 1, borderColor: "#FECACA" }}
                >
                  <Text style={{ color: "#EF4444", fontSize: 13, fontWeight: "300", textAlign: "center" }}>
                    {errorMsg}
                  </Text>
                </View>
              ) : null}
            </VStack>

            <Button
              size="lg"
              onPress={handleLogin}
              isDisabled={isLoading}
              className="mt-6 rounded-xl h-14"
              style={{ backgroundColor: "#10B981" }}
            >
              {isLoading ? (
                <ButtonSpinner color="white" />
              ) : (
                <ButtonText style={{ color: "white", fontWeight: "500", fontSize: 16 }}>
                  Entrar
                </ButtonText>
              )}
            </Button>
          </VStack>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
