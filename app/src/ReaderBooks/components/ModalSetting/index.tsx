import { BreakIcon } from "../Svg/icon";
import styles from "./modal.module.scss";
import { useInterface } from "../../store/storeInterface";
import { ThemesObj } from "../ReactReader/themes/themes";

export function ModalSetting() {
  //@ts-expect-error&&&
  const incrementSize = useInterface((state) => state.incrementSize);
  //@ts-expect-error&&&
  const decrementSize = useInterface((state) => state.decrementSize);
  //@ts-expect-error&&&
  const size = useInterface((state) => state.storeFontSize);
  //@ts-expect-error&&&
  const themeLabe = useInterface((state) => state.storeTheme);
  //@ts-expect-error&&&
  const themeChang = useInterface((state) => state.setStoreTheme);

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
            themeChang("a");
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
            themeChang("b");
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
            themeChang("c");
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
            themeChang("d");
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
            {size}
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
            themeLabe === "" ? " " + styles.borderFontFocus : styles.fontButton
          }
          style={{
            backgroundColor: ThemesObj.b.baseBackground,
            color: ThemesObj.b.baseColor,
          }}
          onClick={() => {
            themeChang("d");
          }}
        >
          Montserrat
        </div>
        <div
          className={
            themeLabe === "" ? " " + styles.borderFontFocus : styles.fontButton
          }
          style={{
            backgroundColor: ThemesObj.b.baseBackground,
            color: ThemesObj.b.baseColor,
          }}
          onClick={() => {
            themeChang("d");
          }}
        >
          Palitino
        </div>
        <div
          className={
            themeLabe === "" ? " " + styles.borderFontFocus : styles.fontButton
          }
          style={{
            backgroundColor: ThemesObj.b.baseBackground,
            color: ThemesObj.b.baseColor,
          }}
          onClick={() => {
            themeChang("d");
          }}
        >
          New York
        </div>
        <div
          className={
            themeLabe === "" ? " " + styles.borderFontFocus : styles.fontButton
          }
          style={{
            backgroundColor: ThemesObj.b.baseBackground,
            color: ThemesObj.b.baseColor,
          }}
          onClick={() => {
            themeChang("d");
          }}
        >
          Literata
        </div>
        <div
          className={
            themeLabe === "" ? " " + styles.borderFontFocus : styles.fontButton
          }
          style={{
            backgroundColor: ThemesObj.b.baseBackground,
            color: ThemesObj.b.baseColor,
          }}
          onClick={() => {
            themeChang("d");
          }}
        >
          Bookman
        </div>
        <div
          className={
            themeLabe === "" ? " " + styles.borderFontFocus : styles.fontButton
          }
          style={{
            backgroundColor: ThemesObj.b.baseBackground,
            color: ThemesObj.b.baseColor,
          }}
          onClick={() => {
            themeChang("d");
          }}
        >
          Book Antiqua
        </div>
      </div>
    </div>
  );
}
