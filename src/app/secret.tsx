import { useRouter } from "expo-router";
import { Pressable, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Text } from "@/components/ui/text";

export default function SecretScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 items-center justify-center p-6">
      <Pressable
        accessibilityLabel="Close secret message"
        onPress={() => router.back()}
        className="absolute inset-0 bg-black/50"
      />

      <Card className="w-full max-w-sm items-center gap-3 px-6 py-8">
        <Text className="text-6xl" style={{ lineHeight: 72 }}>
          💌
        </Text>
        <Text className="text-center leading-6 text-muted-foreground">
          Thank you for being you!
        </Text>
        <Button className="mt-4 w-full" onPress={() => router.back()}>
          <Text>Close</Text>
        </Button>
      </Card>
    </View>
  );
}
