import * as Notifications from "expo-notifications";

import type { Countdown } from "@/types/countdown";

// iOS keeps at most 64 pending local notifications per app.
const MAX_SCHEDULED = 64;

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function requestNotificationPermission() {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted || !current.canAskAgain) return current.granted;
  const result = await Notifications.requestPermissionsAsync();
  return result.granted;
}

async function sync(countdowns: Countdown[]) {
  const { granted } = await Notifications.getPermissionsAsync();
  if (!granted) return;

  const now = Date.now();
  const upcoming = countdowns
    .filter((c) => new Date(c.targetDate).getTime() > now)
    .sort(
      (a, b) =>
        new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime(),
    )
    .slice(0, MAX_SCHEDULED);
  const wanted = new Set(upcoming.map((c) => c.id));

  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  await Promise.all(
    scheduled
      .filter((n) => !wanted.has(n.identifier))
      .map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)),
  );

  await Promise.all(
    upcoming.map((c) =>
      Notifications.scheduleNotificationAsync({
        identifier: c.id,
        content: {
          title: c.title,
          body: "Your countdown is complete 🎉",
          sound: "default",
          data: { url: `/countdown/${c.id}/done` },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: new Date(c.targetDate),
        },
      }),
    ),
  );
}

let queue = Promise.resolve();

// Runs one sync at a time so an older sync can't reschedule a countdown a newer one removed.
export function syncCountdownNotifications(countdowns: Countdown[]) {
  queue = queue
    .then(() => sync(countdowns))
    .catch((error) => console.warn("Failed to sync notifications", error));
  return queue;
}
