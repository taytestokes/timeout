import { Link, Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { SectionList, View } from "react-native";

import { CountdownCard } from "@/components/countdown-card";
import { Footer } from "@/components/footer";
import { PriorityCountdown } from "@/components/priority-countdown";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useCountdowns } from "@/context/countdowns";
import { useNow } from "@/hooks/use-now";
import { isPast } from "@/lib/time";
import type { Countdown } from "@/types/countdown";

import { PriorityEmptyState } from "@/components/priority-empty-state";

type Section = {
  title: string;
  data: Countdown[];
};

const byTargetDate = (a: Countdown, b: Countdown) =>
  new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime();

export default function HomeScreen() {
  const { countdowns, isLoaded } = useCountdowns();
  const now = useNow();

  useEffect(() => {
    if (isLoaded) SplashScreen.hideAsync();
  }, [isLoaded]);

  const upcomingAll = countdowns
    .filter((c) => !isPast(c.targetDate, now))
    .sort(byTargetDate);

  const priority = upcomingAll.find((c) => c.isPriority);
  const upcoming = upcomingAll.filter((c) => c !== priority);

  const past = countdowns
    .filter((c) => isPast(c.targetDate, now))
    .sort((a, b) => byTargetDate(b, a));

  const sections: Section[] = [];
  if (upcoming.length > 0) sections.push({ title: "Upcoming", data: upcoming });
  if (past.length > 0) sections.push({ title: "Past", data: past });

  return (
    <View className="flex-1">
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

      {!isLoaded ? (
        <View className="flex-1" />
      ) : countdowns.length === 0 ? (
        <View className="flex-1 items-center justify-center gap-4 p-6">
          <Text className="text-center text-sm text-muted-foreground">
            Looks like you don’t have any countdowns yet. Create one to start
            counting down to something.
          </Text>
          <Link href="/countdown/new" asChild>
            <Button>
              <Text>Get started</Text>
            </Button>
          </Link>
        </View>
      ) : (
        <SectionList
          className="flex-1"
          sections={sections}
          keyExtractor={(item) => item.id}
          extraData={now}
          contentInsetAdjustmentBehavior="automatic"
          contentContainerClassName="w-full max-w-2xl self-center gap-3 p-4"
          stickySectionHeadersEnabled={false}
          ListHeaderComponent={
            priority ? (
              <PriorityCountdown countdown={priority} now={now} />
            ) : (
              <PriorityEmptyState hasUpcoming={upcoming.length > 0} />
            )
          }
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

      <Footer />
    </View>
  );
}
