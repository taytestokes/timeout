import { Link } from "expo-router";
import { Pressable, View } from "react-native";

import { CountdownDisplay } from "@/components/countdown-display";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { formatTargetDate, isPast } from "@/lib/time";
import { cn } from "@/lib/utils";
import type { Countdown } from "@/types/countdown";

type CountdownCardProps = {
  countdown: Countdown;
  now: number;
};

export function CountdownCard({ countdown, now }: CountdownCardProps) {
  const ended = isPast(countdown.targetDate, now);
  const celebrated = ended && Boolean(countdown.celebratedAt);

  return (
    <Link
      href={{ pathname: "/countdown/[id]", params: { id: countdown.id } }}
      asChild
    >
      <Pressable className="active:opacity-70">
        <Card
          className={cn(
            "flex-row items-center gap-4 py-4",
            celebrated && "opacity-60",
          )}
        >
          <CardHeader className="flex-1 pr-0">
            <CardTitle numberOfLines={1}>{countdown.title}</CardTitle>
            <CardDescription>
              {formatTargetDate(countdown.targetDate)}
            </CardDescription>
          </CardHeader>

          <View className="pr-6">
            {!ended ? (
              <CountdownDisplay targetDate={countdown.targetDate} now={now} />
            ) : celebrated ? null : (
              <Link
                href={{
                  pathname: "/countdown/[id]/done",
                  params: { id: countdown.id },
                }}
                asChild
              >
                <Button
                  size="icon"
                  variant="ghost"
                  accessibilityLabel="Celebrate"
                >
                  <Text className="text-xl">🎉</Text>
                </Button>
              </Link>
            )}
          </View>
        </Card>
      </Pressable>
    </Link>
  );
}
