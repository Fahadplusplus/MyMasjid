import * as SecureStore from "expo-secure-store";
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type NamazName = "Fajr" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";

export type NamazTiming = {
  name: NamazName;
  time: string;
};

type NamazTimingsContextValue = {
  timings: NamazTiming[];
  updateTiming: (name: NamazName, time: string) => Promise<void>;
  updateTimings: (timings: NamazTiming[]) => Promise<void>;
};

const DEFAULT_TIMINGS: NamazTiming[] = [
  { name: "Fajr", time: "05:00" },
  { name: "Dhuhr", time: "01:30" },
  { name: "Asr", time: "05:30" },
  { name: "Maghrib", time: "07:20" },
  { name: "Isha", time: "9:00" },
];

const NamazTimingsContext = createContext<NamazTimingsContextValue | null>(null);
const NAMAZ_TIMINGS_STORAGE_KEY = "mymasjid.namaz.timings";

export function NamazTimingsProvider({ children }: PropsWithChildren) {
  const [timings, setTimings] = useState(DEFAULT_TIMINGS);

  useEffect(() => {
    let isMounted = true;

    async function restoreTimings() {
      const storedTimings = await getStoredTimings();

      if (isMounted && storedTimings) {
        setTimings(storedTimings);
      }
    }

    restoreTimings();

    return () => {
      isMounted = false;
    };
  }, []);

  const updateTiming = useCallback(async (name: NamazName, time: string) => {
    const nextTimings = timings.map((timing) =>
      timing.name === name ? { ...timing, time } : timing,
    );

    setTimings(nextTimings);
    await storeTimings(nextTimings);
  }, [timings]);

  const updateTimings = useCallback(async (nextTimings: NamazTiming[]) => {
    setTimings(nextTimings);
    await storeTimings(nextTimings);
  }, []);

  const value = useMemo(
    () => ({
      timings,
      updateTiming,
      updateTimings,
    }),
    [timings, updateTiming, updateTimings],
  );

  return (
    <NamazTimingsContext.Provider value={value}>
      {children}
    </NamazTimingsContext.Provider>
  );
}

export function useNamazTimings() {
  const context = useContext(NamazTimingsContext);

  if (!context) {
    throw new Error("useNamazTimings must be used inside NamazTimingsProvider");
  }

  return context;
}

async function getStoredTimings() {
  const storedValue = await getStoredValue(NAMAZ_TIMINGS_STORAGE_KEY);

  if (!storedValue) {
    return null;
  }

  try {
    const parsedTimings = JSON.parse(storedValue) as NamazTiming[];
    return isValidTimings(parsedTimings) ? parsedTimings : null;
  } catch {
    return null;
  }
}

async function storeTimings(timings: NamazTiming[]) {
  const value = JSON.stringify(timings);

  if (await isSecureStoreAvailable()) {
    await SecureStore.setItemAsync(NAMAZ_TIMINGS_STORAGE_KEY, value);
    return;
  }

  if (isLocalStorageAvailable()) {
    localStorage.setItem(NAMAZ_TIMINGS_STORAGE_KEY, value);
  }
}

async function getStoredValue(key: string) {
  if (await isSecureStoreAvailable()) {
    return SecureStore.getItemAsync(key);
  }

  if (isLocalStorageAvailable()) {
    return localStorage.getItem(key);
  }

  return null;
}

async function isSecureStoreAvailable() {
  try {
    return await SecureStore.isAvailableAsync();
  } catch {
    return false;
  }
}

function isLocalStorageAvailable() {
  return typeof localStorage !== "undefined";
}

function isValidTimings(value: unknown): value is NamazTiming[] {
  if (!Array.isArray(value)) {
    return false;
  }

  return DEFAULT_TIMINGS.every((defaultTiming) =>
    value.some(
      (timing) =>
        timing?.name === defaultTiming.name && typeof timing.time === "string",
    ),
  );
}
