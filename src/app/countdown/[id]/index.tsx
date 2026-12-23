import * as Haptics from "expo-haptics";
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";

import { Confetti } from "@/components/confetti";
import { CountdownDisplay } from "@/components/countdown-display";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useCountdown, useCountdowns } from "@/context/countdowns";
import { useNow } from "@/hooks/use-now";
import { formatTargetDate, isPast } from "@/lib/time";
import { cn } from "@/lib/utils";

export default function CountdownDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const now = useNow();
  const countdown = useCountdown(id);
  const { celebrateCountdown, setPriority, removeCountdown } = useCountdowns();
  const [showConfetti, setShowConfetti] = useState(false);

  if (!countdown) return null;

  const ended = isPast(countdown.targetDate, now);

  const handleCelebrate = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    celebrateCountdown(countdown.id);
    setShowConfetti(true);
  };

  const handleTogglePriority = () => {
    Haptics.selectionAsync();
    setPriority(countdown.id, !countdown.isPriority);
  };

  const handleDelete = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    router.back();
    removeCountdown(countdown.id);
  };

  return (
    <View className="flex-1">
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="w-full max-w-2xl self-center gap-8 p-6"
      >
        <View className="gap-2">
          <Text className="text-3xl font-bold">{countdown.title}</Text>
          <Text className="text-muted-foreground">
            {formatTargetDate(countdown.targetDate)}
          </Text>
        </View>

        <View className="items-center py-6">
          {ended ? (
            <View className="items-center gap-3">
              <Text
                className={cn(
                  "text-8xl",
                  !countdown.celebratedAt && "opacity-40",
                )}
                style={{ lineHeight: 120 }}
              >
                {countdown.celebratedAt ? "🎉" : "🏁"}
              </Text>
              <Text className="text-center text-2xl font-bold">
                {countdown.celebratedAt ? "Congrats!" : "You've made it!"}
              </Text>

              {!countdown.celebratedAt && (
                <Text className="text-center text-muted-foreground text-sm">
                  Go ahead and celebrate making it through this countdown!
                </Text>
              )}

              {countdown.celebratedAt ? (
                <Text className="text-center text-muted-foreground">
                  {`You finished this countdown on ${formatTargetDate(countdown.celebratedAt)}.`}
                </Text>
              ) : (
                <Button className="mt-2 self-stretch" onPress={handleCelebrate}>
                  <Text>Celebrate</Text>
                </Button>
              )}
            </View>
          ) : (
            <CountdownDisplay
              targetDate={countdown.targetDate}
              now={now}
              size="lg"
            />
          )}
        </View>

        <View className="gap-3">
          {!ended && (
            <Button variant="secondary" onPress={handleTogglePriority}>
              <Text>{countdown.isPriority ? "★" : "☆"}</Text>
            </Button>
          )}

          {!ended && (
            <Link
              href={{
                pathname: "/countdown/[id]/edit",
                params: { id: countdown.id },
              }}
              asChild
            >
              <Button variant="outline">
                <Text>Edit</Text>
              </Button>
            </Link>
          )}

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">
                <Text>Delete</Text>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this countdown?</AlertDialogTitle>
                <AlertDialogDescription>
                  {`"${countdown.title}" will be removed. This can't be undone.`}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>
                  <Text>Cancel</Text>
                </AlertDialogCancel>
                <AlertDialogAction onPress={handleDelete}>
                  <Text>Delete</Text>
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </View>
      </ScrollView>

      {showConfetti && <Confetti />}
    </View>
  );
}
