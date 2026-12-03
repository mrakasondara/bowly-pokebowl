import { create } from "zustand";
import { persist } from "zustand/middleware";

interface BowlConfig {
  base?: string;
  protein?: string;
  toppings?: string[];
  sauces?: string[];
  extras?: string[];
}

export const defaultBowlConfig: BowlConfig = {
  base: "sushi-rice",
  protein: "salmon",
  toppings: ["avocado", "edamame", "cucumber"],
  sauces: ["spicy-mayo"],
  extras: [],
};

interface BuilderStore {
  bowlNameStore: string;
  bowlConfigStore: BowlConfig;
  setBowlNameStore: (name: string) => void;
  setBowlConfigStore: (
    updater: BowlConfig | ((prev: BowlConfig) => BowlConfig)
  ) => void;
  resetBuilder: () => void;
}

export const useBuilderStore = create<BuilderStore>()(
  persist(
    (set) => ({
      bowlNameStore: "My Custom Bowl",
      bowlConfigStore: { ...defaultBowlConfig },

      setBowlNameStore: (name) => set({ bowlNameStore: name }),

      setBowlConfigStore: (updater) =>
        set((state) => {
          const current = state.bowlConfigStore ?? defaultBowlConfig;
          const next =
            typeof updater === "function"
              ? updater(current)
              : { ...current, ...updater };

          return {
            bowlConfigStore: {
              ...defaultBowlConfig,
              ...next,
              toppings: next.toppings ?? [],
              sauces: next.sauces ?? [],
              extras: next.extras ?? [],
            },
          };
        }),

      resetBuilder: () =>
        set({
          bowlNameStore: "My Custom Bowl",
          bowlConfigStore: {
            ...defaultBowlConfig,
            toppings: [...(defaultBowlConfig.toppings ?? [])],
            sauces: [...(defaultBowlConfig.sauces ?? [])],
            extras: [...(defaultBowlConfig.extras ?? [])],
          },
        }),
    }),
    {
      name: "bowly-builder",
      merge: (persistedState, currentState) => {
        const persisted = (persistedState as Partial<BuilderStore>) ?? {};
        const persistedConfig = persisted.bowlConfigStore;

        return {
          ...currentState,
          ...persisted,
          bowlNameStore:
            typeof persisted.bowlNameStore === "string"
              ? persisted.bowlNameStore
              : currentState.bowlNameStore,
          bowlConfigStore: {
            ...defaultBowlConfig,
            ...(persistedConfig ?? {}),
            toppings: persistedConfig?.toppings ?? [
              ...(defaultBowlConfig.toppings ?? []),
            ],
            sauces: persistedConfig?.sauces ?? [
              ...(defaultBowlConfig.sauces ?? []),
            ],
            extras: persistedConfig?.extras ?? [
              ...(defaultBowlConfig.extras ?? []),
            ],
          },
        };
      },
    }
  )
);
