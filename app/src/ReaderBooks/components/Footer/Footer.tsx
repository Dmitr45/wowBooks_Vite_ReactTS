import styles from "./footer.module.scss";
import { ByIcon, TopIcon, QuestionIcon } from "../Svg/icon";
import { Coin } from "../Header/Coin.tsx";
import { useInterface } from "../../store/storeInterface";

export function FooterReader() {
  // @ts-expect-error&&&
  const { toggleScreen } = useInterface();
  return (
    <div className={styles.footerContainer}>
      <div className={styles.flexContainer}>
        <div className={styles.firstColumn} style={{ width: "189px" }}>
          <div className={styles.bayContainer}>
            <div className={styles.button + " " + styles.bay}>
              <ByIcon />
            </div>
            <div className={styles.bayText}>
              <span className={styles.textBackground}>Купить книгу</span>
            </div>
          </div>
          <div className={`${styles.textBackground} ${styles.aboutCoin}`}>
            Узнать о Литкоинах
          </div>
        </div>
        <div className={`${styles.button} ${styles.question}`}>
          <QuestionIcon />
        </div>
        <div className={styles.infoContainer}>
          <div className={`${styles.textBackground} ${styles.topText}`}>
            Во время чтения вы могли бы заработать:{" "}
            <div className={styles.coinCount}>
              <Coin />
            </div>
          </div>
          <div className={`${styles.textBackground} ${styles.textPhone}`}>
            Читая в приложении <b>WoW Books</b> <br />
            вы бы заработали:{" "}
            <div className={styles.coinCount}>
              <Coin />
            </div>
          </div>
          <div className={styles.separator}></div>
          <span className={`${styles.textBackground} ${styles.bottomText}`}>
            Купите книгу, чтобы продолжить чтение в приложении WoW Books,
            получать литкоины и прокачивать аккаунт.
          </span>
        </div>
        <div className={styles.AppContainer}></div>
        <div className={styles.separatorRight}></div>
        <div
          className={`${styles.button} ${styles.buttonFooter}`}
          onClick={() => {
            toggleScreen();
          }}
        >
          <TopIcon />
        </div>
      </div>
    </div>
  );
}
