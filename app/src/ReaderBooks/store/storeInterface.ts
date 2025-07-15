import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
export interface IStoreInterface {
  storeFont:
    | "Montserrat"
    | "Palatino"
    | "New York"
    | "Literata"
    | "Bookman"
    | "Book Antiqua";
  setStoreFont: (font: string) => void;
  storeTheme: "a" | "b" | "c" | "d";
  setStoreTheme: (theme: number) => void;
  storeFontSize: number;
  setStoreFontSize: (size: number) => void;
  incrementSize: () => void;
  decrementSize: () => void;
  isFullScreen: boolean;
  toggleScreen: () => void;
  innerHeight: number;
  isTocOpen: false;
  toggleToc: () => void;
}

export const useInterface = create(
  persist(
    (set) =>
      ({
        storeFont: "Montserrat",
        setStoreFont: (font: string) => set({ storeFont: font }),
        storeTheme: "b",
        setStoreTheme: (theme: number) => set({ storeTheme: theme }),
        storeFontSize: 16,
        setStoreFontSize: (size: number) =>
          set(() => ({ storeSizeFont: size })),
        incrementSize: () =>
          set((state: IStoreInterface) => ({
            storeFontSize: state.storeFontSize + 2,
          })),
        decrementSize: () =>
          set((state: IStoreInterface) => ({
            storeFontSize: state.storeFontSize - 2,
          })),
        isFullScreen: false,
        toggleScreen: () =>
          set((state: IStoreInterface) => ({
            isFullScreen: !state.isFullScreen,
          })),
        isTocOpen: false,
        toggleToc: () =>
          set((state: IStoreInterface) => ({ isTocOpen: !state.isTocOpen })),
        innerHeight: window.innerHeight,
      } as IStoreInterface),
    {
      name: "storeInterface",
      storage: createJSONStorage(() => localStorage), // (optional sessionStorage) by default, localStorage is used
    }
  )
);
