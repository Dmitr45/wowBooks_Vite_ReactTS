import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface IStoreBook {
  totalTime: number;
  addTotalTime: (time: number) => void;
  location: string; // current location in book
  setLocation: (location: string) => void; // set current location in book
  resetTotalTime: () => void; // reset store
  arrChapter: string[];
  setArrChapter: (arr: string[]) => void; // set array of chapters
  titleChapter: string;
  setTitleChapter: (str: string) => void;
  progress: number;
  setProgress: (num: number) => void;
}

export const useStoreBook = create<IStoreBook>()(
  persist(
    (set, get) => ({
      resetTotalTime: () => {
        set({ totalTime: 0 });
        localStorage.clear();
      }, // reset store
      totalTime: 0, //
      addTotalTime: (msec: number) =>
        set({ totalTime: get().totalTime + msec }), // add msec
      location: "1", // current location in book
      setLocation: (location: string) => set({ location: location }),
      arrChapter: [], // array of chapters
      setArrChapter: (arr: any[]) => set({ arrChapter: arr }),
      titleChapter: "Управление хаосом",
      setTitleChapter: (str: string) => set({ titleChapter: str }),
      progress: 0,
      setProgress: (num: number) => set({ progress: num }),
    }),
    {
      name: "storeBook",
      storage: createJSONStorage(() => localStorage), // (optional sessionStorage) by default, localStorage is used
    }
  )
);
