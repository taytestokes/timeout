import { Link } from "expo-router";
import { View } from "react-native";

import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

type PriorityEmptyStateProps = {
  hasUpcoming: boolean;
};

export function PriorityEmptyState({ hasUpcoming }: PriorityEmptyStateProps) {
  return (
    <View className="mb-2 items-center gap-2 rounded-3xl border-2 border-dashed border-border px-6 py-8">
      <Text className="text-4xl" style={{ lineHeight: 48 }}>
        ⭐
      </Text>
      <Text className="text-center text-lg font-semibold">
        No priority countdown
      </Text>
      <Text className="text-center text-muted-foreground text-sm">
        {hasUpcoming
          ? "Select an upcoming countdown and tap ☆ to feature it here."
          : "Create a new countdown, then set it as your priority to feature it here."}
      </Text>
      {!hasUpcoming && (
        <Link href="/countdown/new" asChild>
          <Button variant="outline" className="mt-2">
            <Text>Create a countdown</Text>
          </Button>
        </Link>
      )}
    </View>
  );
}
