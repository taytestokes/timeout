import { Link, Stack } from "expo-router";
import { SectionList, View } from "react-native";

import { CountdownCard } from "@/components/countdown-card";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useCountdowns } from "@/context/countdowns";
import { useNow } from "@/hooks/use-now";
import { isPast } from "@/lib/time";
import type { Countdown } from "@/types/countdown";

type Section = {
  title: string;
  data: Countdown[];
};

const byTargetDate = (a: Countdown, b: Countdown) =>
  new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime();

export default function HomeScreen() {
  const { countdowns, isLoaded, addCountdown } = useCountdowns();
  const now = useNow();

  const upcoming = countdowns
    .filter((c) => !isPast(c.targetDate, now))
    .sort(byTargetDate);

  const past = countdowns
    .filter((c) => isPast(c.targetDate, now))
    .sort((a, b) => byTargetDate(b, a));

  const sections: Section[] = [];
  if (upcoming.length > 0) sections.push({ title: "Upcoming", data: upcoming });
  if (past.length > 0) sections.push({ title: "Past", data: past });

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Link href="/countdown/new" asChild>
              <Button variant="ghost" size="sm">
                <Text>New</Text>
              </Button>
            </Link>
          ),
        }}
      />

      {!isLoaded ? null : sections.length === 0 ? (
        <View className="flex-1 items-center justify-center gap-4 p-6">
          <Text className="text-xl font-semibold">No countdowns yet</Text>
          <Text className="text-center text-muted-foreground">
            Create one to start counting down to something.
          </Text>
          <Link href="/countdown/new" asChild>
            <Button>
              <Text>Create a countdown</Text>
            </Button>
          </Link>
        </View>
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          extraData={now}
          contentInsetAdjustmentBehavior="automatic"
          contentContainerClassName="w-full max-w-2xl self-center gap-3 p-4"
          stickySectionHeadersEnabled={false}
          renderSectionHeader={({ section }) => (
            <Text className="pt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {section.title}
            </Text>
          )}
          renderItem={({ item }) => (
            <CountdownCard countdown={item} now={now} />
          )}
        />
      )}

      <View>
        <Text className="text-center text-muted-foreground">
          Made for Genesee ❤️
        </Text>
      </View>
    </>
  );
}
