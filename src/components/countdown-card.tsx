import { Link } from "expo-router";
import { Pressable } from "react-native";

import { CountdownDisplay } from "@/components/countdown-display";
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

  return (
    <Link
      href={{ pathname: "/countdown/[id]/edit", params: { id: countdown.id } }}
      asChild
    >
      <Pressable className="active:opacity-70">
        <Card
          className={cn(
            "flex-row items-center gap-4 py-4",
            ended && "opacity-60",
          )}
        >
          <CardHeader className="flex-1 pr-0">
            <CardTitle numberOfLines={1}>{countdown.title}</CardTitle>
            <CardDescription>
              {formatTargetDate(countdown.targetDate)}
            </CardDescription>
          </CardHeader>

          <Text className="pr-6">
            {ended ? (
              <Text className="text-muted-foreground">Ended</Text>
            ) : (
              <CountdownDisplay targetDate={countdown.targetDate} now={now} />
            )}
          </Text>
        </Card>
      </Pressable>
    </Link>
  );
}
