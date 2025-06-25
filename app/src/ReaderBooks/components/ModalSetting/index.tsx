import { BreakIcon } from "../Svg/icon";
import styles from "./modal.module.scss";

export function ModalSetting() {
  return (
    <div className={styles.modalContainer}>
      <div className={styles.settingTheme}>
        <div className={styles.themeButton}>a</div>
        <div className={styles.themeButton}>b</div>
        <div className={styles.themeButton}>c</div>
        <div className={styles.themeButton}>d</div>
        <div className={styles.button + " " + styles.textBackground}>
          <b>+A</b>
        </div>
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
