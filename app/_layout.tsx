// app/_layout.tsx
import { Stack } from "expo-router";
import { Text } from "react-native";
import { MyContextProvider } from "./Context";

export default function RootLayout() {
  return (
    <MyContextProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#0A0F24" },
          headerTintColor: "#fff",
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="mainmenu"
          options={{
            headerTitle: () => (
              <Text
                style={{
                  color: "#F9D689",
                  fontWeight: "bold",
                  fontSize: 18,
                }}
              >
                Menú Principal
              </Text>
            ),
          }}
        />

        <Stack.Screen
          name="credits"
          options={{
            headerTitle: () => (
              <Text
                style={{
                  color: "#F9D689",
                  fontWeight: "bold",
                  fontSize: 18,
                }}
              >
                Créditos
              </Text>
            ),
          }}
        />
      </Stack>
    </MyContextProvider>
  );
}
