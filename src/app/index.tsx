import { View } from "react-native";

import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-background">
      <Text className="text-2xl font-bold">Timeout</Text>
      <Button>
        <Text>It works</Text>
      </Button>
    </View>
  );
}
