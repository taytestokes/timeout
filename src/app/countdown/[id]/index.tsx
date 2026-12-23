import * as Haptics from "expo-haptics";
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, View } from "react-native";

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

export default function CountdownDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const now = useNow();
  const countdown = useCountdown(id);
  const { removeCountdown } = useCountdowns();

  if (!countdown) return null;

  const ended = isPast(countdown.targetDate, now);

  const handleDelete = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    router.back();
    removeCountdown(countdown.id);
  };

  return (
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
          <Text className="text-4xl font-bold text-muted-foreground">
            Ended
          </Text>
        ) : (
          <CountdownDisplay
            targetDate={countdown.targetDate}
            now={now}
            size="lg"
          />
        )}
      </View>

      <View className="gap-3">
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
  );
}
