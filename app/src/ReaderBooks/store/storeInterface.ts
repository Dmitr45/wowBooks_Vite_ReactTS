import { create } from "zustand";

interface ITheme {
  name: string;
  color: string;
  background: string;
}

export interface IStoreInterface {
  storeThemeArr: ITheme[];
  storeFont: "montserrat" | "antic";
  setStoreFont: (font: string) => void;
  storeTheme: "a" | "b" | "c" | "d";
  setStoreTheme: (theme: number) => void;
  storeFontSize: number;
  setStoreFontSize: (size: number) => void;
}

const themesArr: ITheme[] = [
  {
    name: "a",
    color: "#fff",
    background: "#513748",
  },
  {
    name: "b",
    color: "#F5EFDD",
    background: "#513748",
  },
  {
    name: "c",
    color: "#6E422E",
    background: "#F5EFDD",
  },
  {
    name: "d",
    color: "#000",
    background: "#fff",
  },
];

export const useInterface = create(
  (set) =>
    ({
      storeThemeArr: themesArr,
      storeFont: "montserrat",
      setStoreFont: (font: string) => set({ storeFont: font }),
      storeTheme: "a",
      setStoreTheme: (theme: number) => set({ storeTheme: theme }),
      storeFontSize: 16,
      setStoreFontSize: (size: number) => set(() => ({ storeSizeFont: size })),
    } as IStoreInterface)
);
