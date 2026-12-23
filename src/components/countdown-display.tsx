import { Fragment } from "react";
import { View } from "react-native";

import { Text } from "@/components/ui/text";
import { formatDDHHMM, getTimeRemaining, pad } from "@/lib/time";

type CountdownDisplayProps = {
  targetDate: string;
  now: number;
  size?: "sm" | "lg";
};

export function CountdownDisplay({
  targetDate,
  now,
  size = "sm",
}: CountdownDisplayProps) {
  const remaining = getTimeRemaining(targetDate, now);

  if (size === "lg") {
    const units = [
      { value: remaining.days, label: "Days" },
      { value: remaining.hours, label: "Hrs" },
      { value: remaining.minutes, label: "Min" },
    ];

    return (
      <View className="flex-row items-start justify-center">
        {units.map((unit, index) => (
          <Fragment key={unit.label}>
            {index > 0 && (
              <Text className="px-1 text-6xl font-bold text-muted-foreground md:text-8xl">
                :
              </Text>
            )}
            <View className="items-center">
              <Text
                className="text-6xl font-bold md:text-8xl"
                style={{ fontVariant: ["tabular-nums"] }}
              >
                {pad(unit.value)}
              </Text>
              <Text className="text-xs uppercase tracking-widest text-muted-foreground">
                {unit.label}
              </Text>
            </View>
          </Fragment>
        ))}
      </View>
    );
  }

  return (
    <Text
      className="text-lg font-semibold"
      style={{ fontVariant: ["tabular-nums"] }}
    >
      {formatDDHHMM(remaining)}
    </Text>
  );
}
