import { BreakIcon } from "../Svg/icon";
import styles from "./modal.module.scss";
import { useInterface } from "../../store/storeInterface";

export function ModalSetting() {
  //@ts-expect-error&&&
  const size = useInterface((state) => state.storeFontSize);
  //@ts-expect-error&&&
  const updateSize = useInterface((state) => state.setStoreFontSize);

  return (
    <div className={styles.modalContainer}>
      <div className={styles.settingTheme}>
        <div className={styles.themeButton}>a</div>
        <div className={styles.themeButton}>b</div>
        <div className={styles.themeButton}>c</div>
        <div className={styles.themeButton}>d</div>
        <div
          onClick={() => {
            updateSize(45);
          }}
          className={styles.button + " " + styles.textBackground}
        >
          <b>+A</b>
        </div>
        {size}
        <div className={styles.button + " " + styles.textBackground}>
          <b>-A</b>
        </div>
      </div>
      <div>
        <BreakIcon />
      </div>
      <div className={styles.settingFont}></div>
    </div>
  );
}
