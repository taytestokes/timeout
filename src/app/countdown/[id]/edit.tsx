import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { View } from "react-native";

import { CountdownForm } from "@/components/countdown-form";
import { Text } from "@/components/ui/text";
import { useCountdown, useCountdowns } from "@/context/countdowns";

export default function EditCountdownScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const countdown = useCountdown(id);
  const { updateCountdown } = useCountdowns();

  if (!countdown) {
    return (
      <View className="flex-1 items-center justify-center p-6">
        <Text className="text-muted-foreground">
          This countdown no longer exists.
        </Text>
      </View>
    );
  }

  return (
    <CountdownForm
      initialValues={{
        title: countdown.title,
        targetDate: countdown.targetDate,
      }}
      submitLabel="Save"
      onSubmit={(input) => {
        updateCountdown(countdown.id, input);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.back();
      }}
    />
  );
}
