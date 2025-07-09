import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface IStoreBook {
    totalTime: number;
    addTotalTime: (time: number) => void;
    location: string; // ✅ изменено с number на string
    setLocation: (location: string) => void; // ✅ изменено с number на string
    resetTotalTime: () => void;
    arrChapter: string[];
    setArrChapter: (arr: string[]) => void;
    titleChapter: string;
    setTitleChapter: (str: string) => void;
}

export const useStoreBook = create<IStoreBook>()(
    persist(
        (set, get) => ({
            resetTotalTime: () => {
                set({ totalTime: 0 });
                localStorage.clear();
            },
            totalTime: 0,
            addTotalTime: (msec: number) =>
                set({ totalTime: get().totalTime + msec }),
            location: "0", // ✅ начальное значение — строка
            setLocation: (location: string) => set({ location }), // ✅ строка
            arrChapter: [],
            setArrChapter: (arr: string[]) => set({ arrChapter: arr }),
            titleChapter: "Управление хаосом",
            setTitleChapter: (str: string) => set({ titleChapter: str }),
        }),
        {
            name: "storeBook",
            storage: createJSONStorage(() => localStorage),
        }
    )
);
