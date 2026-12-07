import { Stack } from 'expo-router';
import { AuthProvider } from '../src/auth/AuthContext';
import { configureForegroundNotifications } from '../src/services/pushNotificationService';

// Module scope: must be registered before any notification arrives, and only once
configureForegroundNotifications();

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </AuthProvider>
  );
}
