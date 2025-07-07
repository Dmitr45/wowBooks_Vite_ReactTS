import { BreakIcon } from "../Svg/icon";
import styles from "./modal.module.scss";
import { useInterface } from "../../store/storeInterface";
import { ThemesObj } from "../ReactReader/themes/themes";

export function ModalSetting() {
  const {
    //@ts-expect-error &&&
    incrementSize,
    //@ts-expect-error &&&
    decrementSize,
    //@ts-expect-error &&&
    storeFontSize,
    //@ts-expect-error &&&
    themeLabe,
    //@ts-expect-error &&&
    setStoreTheme,
    //@ts-expect-error &&&
    storeFont,
    //@ts-expect-error &&&
    setStoreFont,
  } = useInterface();

  return (
    <div className={styles.modalContainer}>
      <div className={styles.settingTheme}>
        <div
          className={
            themeLabe === "a" ? " " + styles.borderFocus : styles.themeButton
          }
          style={{
            backgroundColor: ThemesObj.a.baseBackground,
            color: ThemesObj.a.baseColor,
          }}
          onClick={() => {
            setStoreTheme("a");
          }}
        >
          a
        </div>
        <div
          className={
            themeLabe === "b" ? " " + styles.borderFocus : styles.themeButton
          }
          style={{
            backgroundColor: ThemesObj.b.baseBackground,
            color: ThemesObj.b.baseColor,
          }}
          onClick={() => {
            setStoreTheme("b");
          }}
        >
          b
        </div>
        <div
          className={
            themeLabe === "c" ? " " + styles.borderFocus : styles.themeButton
          }
          style={{
            backgroundColor: ThemesObj.c.baseBackground,
            color: ThemesObj.c.baseColor,
          }}
          onClick={() => {
            setStoreTheme("c");
          }}
        >
          c
        </div>
        <div
          className={
            themeLabe === "d" ? " " + styles.borderFocus : styles.themeButton
          }
          style={{
            backgroundColor: ThemesObj.d.baseBackground,
            color: ThemesObj.d.baseColor,
          }}
          onClick={() => {
            setStoreTheme("d");
          }}
        >
          d
        </div>
        <div className={styles.sizeButtons}>
          <div
            onClick={() => {
              incrementSize();
            }}
            className={styles.buttonLeft + " " + styles.textBackground}
          >
            <b>+A</b>
          </div>
          <div className={styles.resultSize + " " + styles.textBackground}>
            {storeFontSize}
          </div>
          <div
            className={styles.buttonRight + " " + styles.textBackground}
            onClick={() => {
              decrementSize();
            }}
          >
            <b>-A</b>
          </div>
        </div>
      </div>
      <div>
        <BreakIcon />
      </div>
      <div className={styles.settingFont}>
        <div
          className={
            storeFont === "Montserrat"
              ? " " + styles.borderFontFocus
              : styles.fontButton
          }
          style={{
            backgroundColor: ThemesObj.b.baseBackground,
            color: ThemesObj.b.baseColor,
            fontFamily: "Montserrat",
          }}
          onClick={() => {
            setStoreFont("Montserrat");
          }}
        >
          Montserrat
        </div>
        <div
          className={
            storeFont === "Palatino"
              ? " " + styles.borderFontFocus
              : styles.fontButton
          }
          style={{
            backgroundColor: ThemesObj.b.baseBackground,
            color: ThemesObj.b.baseColor,
            fontFamily: "Palatino",
          }}
          onClick={() => {
            setStoreFont("Palatino");
          }}
        >
          Palitino
        </div>
        <div
          className={
            storeFont === "New York"
              ? " " + styles.borderFontFocus
              : styles.fontButton
          }
          style={{
            backgroundColor: ThemesObj.b.baseBackground,
            color: ThemesObj.b.baseColor,
            fontFamily: "New York",
          }}
          onClick={() => {
            setStoreFont("New York");
          }}
        >
          New York
        </div>
        <div
          className={
            storeFont === "Literata"
              ? " " + styles.borderFontFocus
              : styles.fontButton
          }
          style={{
            backgroundColor: ThemesObj.b.baseBackground,
            color: ThemesObj.b.baseColor,
            fontFamily: "Literata",
          }}
          onClick={() => {
            setStoreFont("Literata");
          }}
        >
          Literata
        </div>
        <div
          className={
            storeFont === "Bookman"
              ? " " + styles.borderFontFocus
              : styles.fontButton
          }
          style={{
            backgroundColor: ThemesObj.b.baseBackground,
            color: ThemesObj.b.baseColor,
            fontFamily: "Bookman",
          }}
          onClick={() => {
            setStoreFont("Bookman");
          }}
        >
          Bookman
        </div>
        <div
          className={
            storeFont === "Book Antiqua"
              ? " " + styles.borderFontFocus
              : styles.fontButton
          }
          style={{
            backgroundColor: ThemesObj.b.baseBackground,
            color: ThemesObj.b.baseColor,
            fontFamily: "Book Antiqua",
          }}
          onClick={() => {
            setStoreFont("Book Antiqua");
          }}
        >
          Book Antiqua
        </div>
      </div>
    </div>
  );
}
