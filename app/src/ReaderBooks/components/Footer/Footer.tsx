import styles from "./footer.module.scss";
import { ByIcon } from "../Svg/icon";

export function FooterReader() {
  return (
    <div className={styles.footerContainer}>
      <div className={styles.flexContainer}>
        <div className={styles.bayContainer}>
          <div className={styles.button + " " + styles.bay}>
            <ByIcon />
          </div>
          <div className={styles.bayText}>
            <span className={styles.textBackground}>Купить книгу</span>
          </div>
        </div>
        <div className={styles.infoContainer}>
          <div className={styles.textBackground}>
            Во время чтения вы могли бы заработать: 69
            <img src="/coin.png" alt="Coin" />
          </div>
          <div className={styles.separator}></div>
          <span className={styles.textBackground}>
            Купите книгу, чтобы продолжить чтение в приложении WoW Books,
            получать литкоины и прокачивать аккаунт.
          </span>
        </div>
        <div className={styles.AppContainer}>
          <img src="/AppStore.png" alt="App Store" />
        </div>
      </div>
    </div>
  );
}
