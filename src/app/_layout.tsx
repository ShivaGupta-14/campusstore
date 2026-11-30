import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#1f4e3d' },
        headerTintColor: '#ffffff',
        contentStyle: { backgroundColor: '#fdf8ef' },
      }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="category/[id]" />
    </Stack>
  );
}
