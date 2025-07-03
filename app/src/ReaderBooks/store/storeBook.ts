import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface IStoreBook {
  totalTime: number;
  addTotalTime: (time: number) => void;
  location: number;
  setLocation: (location: number) => void;
}

export const useStoreBook = create<IStoreBook>()(
  persist(
    (set, get) => ({
      totalTime: 0, //
      addTotalTime: (msec: number) =>
        set({ totalTime: get().totalTime + msec }), // add msec
      location: 1,
      setLocation: (location: number) => set({ location: location }),
    }),
    {
      name: "storeBook",
      storage: createJSONStorage(() => localStorage), // (optional sessionStorage) by default, localStorage is used
    }
  )
);
