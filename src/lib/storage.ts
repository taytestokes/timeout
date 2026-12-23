import AsyncStorage from "@react-native-async-storage/async-storage";

import type { Countdown } from "@/types/countdown";

const STORAGE_KEY = "timeout.countdowns.v1";

export async function loadCountdowns(): Promise<Countdown[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveCountdowns(countdowns: Countdown[]) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(countdowns));
}
