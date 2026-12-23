import { Link } from "expo-router";
import { Fragment } from "react";
import { Pressable, View } from "react-native";

import { Text } from "@/components/ui/text";
import { formatTargetDate, getTimeRemaining, pad } from "@/lib/time";
import type { Countdown } from "@/types/countdown";

type PriorityCountdownProps = {
  countdown: Countdown;
  now: number;
};

export function PriorityCountdown({ countdown, now }: PriorityCountdownProps) {
  const { days, hours, minutes } = getTimeRemaining(countdown.targetDate, now);
  const parts = [pad(days), pad(hours), pad(minutes)];

  return (
    <Link
      href={{ pathname: "/countdown/[id]", params: { id: countdown.id } }}
      asChild
    >
      <Pressable
        className="mb-2 active:opacity-80"
        accessibilityRole="button"
        accessibilityLabel={`Priority countdown: ${countdown.title}, ${days} days, ${hours} hours, ${minutes} minutes remaining`}
      >
        <View className="items-center rounded-3xl border border-border bg-card px-6 py-8 shadow-sm shadow-black/5">
          <Text className="mb-5 text-center text-2xl text-semibold font-medium text-foreground">
            {countdown.title}
          </Text>

          <View className="max-w-full items-center gap-1 rounded-2xl border border-black/20 bg-foreground px-6 py-4 shadow-lg shadow-black/30">
            <View className="flex-row items-center">
              {parts.map((part, index) => (
                <Fragment key={index}>
                  {index > 0 && (
                    <Text className="px-2 text-3xl font-bold text-background">
                      :
                    </Text>
                  )}
                  <Text
                    className="text-4xl font-semibold text-background"
                    style={{ fontVariant: ["tabular-nums"] }}
                  >
                    {part}
                  </Text>
                </Fragment>
              ))}
            </View>
          </View>

          <Text className="mt-5 text-sm text-muted-foreground">
            {formatTargetDate(countdown.targetDate)}
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}
