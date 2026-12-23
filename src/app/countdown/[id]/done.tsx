import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";
import { Pressable, View } from "react-native";

import { Confetti } from "@/components/confetti";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { useCountdown, useCountdowns } from "@/context/countdowns";

export default function CelebrationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const countdown = useCountdown(id);
  const { celebrateCountdown } = useCountdowns();

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, []);

  const handleClose = () => {
    celebrateCountdown(id);
    router.back();
  };

  return (
    <View className="flex-1 items-center justify-center p-6">
      <Pressable
        accessibilityLabel="Close celebration"
        onPress={handleClose}
        className="absolute inset-0 bg-black/50"
      />

      {countdown && (
        <Card className="w-full max-w-sm items-center gap-3 px-6 py-8">
          <Text className="text-8xl" style={{ lineHeight: 120 }}>
            🎉
          </Text>
          <Text className="text-center text-2xl font-bold">
            Congratulations!
          </Text>
          <Text className="text-center text-muted-foreground">
            You completed the countdown to{" "}
            <Text className="font-semibold text-foreground">
              {countdown.title}
            </Text>
            .
          </Text>
          <Button className="mt-4 w-full" onPress={handleClose}>
            <Text>Close</Text>
          </Button>
        </Card>
      )}

      <Confetti />
    </View>
  );
}
