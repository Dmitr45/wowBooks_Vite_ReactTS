import { create } from "zustand";
import { ThemesObj } from "../components/ReactReader/themes/themes";

export interface IStoreInterface {
  storeFont: "montserrat" | "antic";
  setStoreFont: (font: string) => void;
  storeTheme: "a" | "b" | "c" | "d";
  setStoreTheme: (theme: number) => void;
  storeFontSize: number;
  setStoreFontSize: (size: number) => void;
  incrementSize: () => void;
  decrementSize: () => void;
  isFullScreen: boolean;
  toggleScreen: () => void;
}

export const useInterface = create(
  (set) =>
    ({
      storeFont: "montserrat",
      setStoreFont: (font: string) => set({ storeFont: font }),
      storeTheme: "b",
      setStoreTheme: (theme: number) => set({ storeTheme: theme }),
      storeFontSize: 16,
      setStoreFontSize: (size: number) => set(() => ({ storeSizeFont: size })),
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
    } as IStoreInterface)
);
