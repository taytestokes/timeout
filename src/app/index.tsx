import { View } from "react-native";

import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useCountdowns } from "@/context/countdowns";

export default function HomeScreen() {
  const { countdowns, addCountdown } = useCountdowns();

  return (
    <View className="flex-1 items-center justify-center gap-4 bg-background">
      <Text className="text-2xl font-bold">Timeout</Text>
      <Button
        onClick={() =>
          addCountdown({ title: "Test", targetDate: new Date().toISOString() })
        }
      >
        <Text>Add Countdown</Text>
      </Button>
      <Text>{countdowns.length}</Text>
    </View>
  );
}
