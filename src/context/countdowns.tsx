import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type PropsWithChildren,
} from "react";

import { createId } from "@/lib/id";
import { loadCountdowns, saveCountdowns } from "@/lib/storage";
import type { Countdown, CountdownInput } from "@/types/countdown";

type State = {
  countdowns: Countdown[];
  isLoaded: boolean;
};

type Action =
  | { type: "hydrate"; countdowns: Countdown[] }
  | { type: "add"; countdown: Countdown }
  | { type: "update"; id: string; input: CountdownInput; updatedAt: string }
  | { type: "remove"; id: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "hydrate":
      return { countdowns: action.countdowns, isLoaded: true };
    case "add":
      return { ...state, countdowns: [...state.countdowns, action.countdown] };
    case "update":
      return {
        ...state,
        countdowns: state.countdowns.map((c) =>
          c.id === action.id
            ? { ...c, ...action.input, updatedAt: action.updatedAt }
            : c,
        ),
      };
    case "remove":
      return {
        ...state,
        countdowns: state.countdowns.filter((c) => c.id !== action.id),
      };
  }
}

type CountdownsContextValue = {
  countdowns: Countdown[];
  isLoaded: boolean;
  addCountdown: (input: CountdownInput) => Countdown;
  updateCountdown: (id: string, input: CountdownInput) => void;
  removeCountdown: (id: string) => void;
};

const CountdownsContext = createContext<CountdownsContextValue | null>(null);

export function CountdownsProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(reducer, {
    countdowns: [],
    isLoaded: false,
  });

  useEffect(() => {
    loadCountdowns().then((countdowns) =>
      dispatch({ type: "hydrate", countdowns }),
    );
  }, []);

  useEffect(() => {
    if (!state.isLoaded) return;
    saveCountdowns(state.countdowns);
  }, [state.countdowns, state.isLoaded]);

  const addCountdown = (input: CountdownInput) => {
    const timestamp = new Date().toISOString();
    const countdown: Countdown = {
      id: createId(),
      ...input,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    dispatch({ type: "add", countdown });
    return countdown;
  };

  const updateCountdown = (id: string, input: CountdownInput) => {
    dispatch({
      type: "update",
      id,
      input,
      updatedAt: new Date().toISOString(),
    });
  };

  const removeCountdown = (id: string) => {
    dispatch({ type: "remove", id });
  };

  return (
    <CountdownsContext.Provider
      value={{
        countdowns: state.countdowns,
        isLoaded: state.isLoaded,
        addCountdown,
        updateCountdown,
        removeCountdown,
      }}
    >
      {children}
    </CountdownsContext.Provider>
  );
}

export function useCountdowns() {
  const context = useContext(CountdownsContext);
  if (!context) {
    throw new Error("useCountdowns must be used inside CountdownsProvider");
  }
  return context;
}

export function useCountdown(id: string) {
  return useCountdowns().countdowns.find((c) => c.id === id);
}
