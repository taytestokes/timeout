import "../../global.css";

import { PortalHost } from "@rn-primitives/portal";
import { Stack } from "expo-router";
import { ThemeProvider } from "expo-router/react-navigation";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";

import { useColorScheme } from "nativewind";

import { CountdownsProvider } from "@/context/countdowns";
import { useNotificationObserver } from "@/hooks/use-notification-observer";

import { NAV_THEME } from "../lib/theme";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { colorScheme } = useColorScheme();
  const scheme = colorScheme ?? "light";
  useNotificationObserver();

  return (
    <ThemeProvider value={NAV_THEME[scheme]}>
      <CountdownsProvider>
        <StatusBar style={scheme === "dark" ? "light" : "dark"} />
        <Stack>
          <Stack.Screen name="index" options={{ title: "Timeout" }} />
          <Stack.Screen name="countdown/[id]/index" options={{ title: "" }} />
          <Stack.Screen
            name="countdown/new"
            options={{ presentation: "modal", title: "New Countdown" }}
          />
          <Stack.Screen
            name="countdown/[id]/edit"
            options={{ presentation: "modal", title: "Edit Countdown" }}
          />
          <Stack.Screen
            name="countdown/[id]/done"
            options={{
              presentation: "transparentModal",
              animation: "fade",
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="secret"
            options={{
              presentation: "transparentModal",
              animation: "fade",
              headerShown: false,
            }}
          />
        </Stack>
        <PortalHost />
      </CountdownsProvider>
    </ThemeProvider>
  );
}
