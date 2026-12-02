import { Stack } from "expo-router";
import "../../global.css";

const RootLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(auth)/login" />
      <Stack.Screen name="(auth)/register" />
      <Stack.Screen name="wedstrijd-toevoegen" />
      <Stack.Screen name="teams-verdelen" />
      <Stack.Screen name="wedstrijd-details" />
    </Stack>
  );
}

export default RootLayout;