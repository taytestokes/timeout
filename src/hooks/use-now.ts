import { useEffect, useState } from "react";
import { AppState } from "react-native";

const MINUTE = 60_000;

export function useNow() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const scheduleNextTick = () => {
      clearTimeout(timeout);
      const msUntilNextMinute = MINUTE - (Date.now() % MINUTE);
      timeout = setTimeout(() => {
        setNow(Date.now());
        scheduleNextTick();
      }, msUntilNextMinute);
    };

    scheduleNextTick();

    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        setNow(Date.now());
        scheduleNextTick();
      }
    });

    return () => {
      clearTimeout(timeout);
      subscription.remove();
    };
  }, []);

  return now;
}
