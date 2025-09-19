// import { Stack } from "expo-router";

// export default function RootLayout() {
//   return <Stack />;
// }

// import { Stack } from 'expo-router';

// export default function RootLayout() {
//   return (
//     <Stack screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="index" />
//       <Stack.Screen name="home" />
//       <Stack.Screen name="profile" />
//     </Stack>
//   );
// }

// import { Stack } from 'expo-router';

// export default function RootLayout() {
//   return (
//     <Stack screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="index" />
//       <Stack.Screen name="home" />
//       <Stack.Screen name="profile" />
//       <Stack.Screen name="scan" />
//       <Stack.Screen name="admin" />
//     </Stack>
//   );
// }

import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="admin-login" />
      <Stack.Screen name="home" />
      <Stack.Screen name="profile" />
      <Stack.Screen name="scanner" />
      <Stack.Screen name="admin" />
    </Stack>
  );
}