import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";

import { CountdownForm } from "@/components/countdown-form";
import { useCountdowns } from "@/context/countdowns";
import { requestNotificationPermission } from "@/lib/notifications";

export default function NewCountdownScreen() {
  const router = useRouter();
  const { addCountdown } = useCountdowns();

  return (
    <CountdownForm
      submitLabel="Create"
      onSubmit={async (input) => {
        await requestNotificationPermission();
        addCountdown(input);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.back();
      }}
    />
  );
}
