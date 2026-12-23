import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import { ScrollView, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/text";
import type { CountdownInput } from "@/types/countdown";

const DAY = 86_400_000;

type CountdownFormProps = {
  initialValues?: CountdownInput;
  submitLabel: string;
  onSubmit: (input: CountdownInput) => void;
};

type FormErrors = {
  title?: string;
  date?: string;
};

export function CountdownForm({
  initialValues,
  submitLabel,
  onSubmit,
}: CountdownFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [date, setDate] = useState(() =>
    initialValues
      ? new Date(initialValues.targetDate)
      : new Date(Date.now() + DAY),
  );
  const [errors, setErrors] = useState<FormErrors>({});

  const handleSubmit = () => {
    const targetDate = new Date(date);
    targetDate.setSeconds(0, 0);

    const nextErrors: FormErrors = {};
    if (!title.trim()) {
      nextErrors.title = "Give your countdown a name.";
    }
    if (targetDate.getTime() <= Date.now()) {
      nextErrors.date = "Pick a date and time in the future.";
    }

    setErrors(nextErrors);
    if (nextErrors.title || nextErrors.date) return;

    onSubmit({ title: title.trim(), targetDate: targetDate.toISOString() });
  };

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      contentContainerClassName="w-full max-w-2xl self-center gap-6 p-4"
    >
      <View className="gap-2">
        <Label nativeID="title-label">Title</Label>
        <Input
          aria-labelledby="title-label"
          value={title}
          onChangeText={setTitle}
          placeholder="Vacation, birthday, launch day…"
          autoFocus={!initialValues}
          maxLength={60}
          returnKeyType="done"
        />
        {errors.title && (
          <Text className="text-sm text-destructive">{errors.title}</Text>
        )}
      </View>

      <View className="gap-2">
        <Label>Date and time</Label>
        <DateTimePicker
          value={date}
          mode="datetime"
          display="inline"
          minimumDate={new Date()}
          onValueChange={(_event, selected) => selected && setDate(selected)}
        />
        {errors.date && (
          <Text className="text-sm text-destructive">{errors.date}</Text>
        )}
      </View>

      <Button onPress={handleSubmit}>
        <Text>{submitLabel}</Text>
      </Button>
    </ScrollView>
  );
}
