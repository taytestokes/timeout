import { Link } from "expo-router";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "@/components/ui/text";

export function Footer() {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="items-center border-t border-border pt-3"
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}
    >
      <Link href="/secret" asChild>
        <Pressable hitSlop={12} className="active:opacity-60">
          <Text className="text-sm text-muted-foreground">
            Made for Genesee ❤️
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}
