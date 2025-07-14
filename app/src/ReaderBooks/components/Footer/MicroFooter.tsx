import styles from "./footer.module.scss";
import { TopIcon } from "../Svg/icon";
import { useInterface } from "../../store/storeInterface";

export function MicroFooterReader() {
  //@ts-expect-error&&&
  const toggleScreen = useInterface((state) => state.toggleScreen);
  return (
    <div className={styles.microFooterContainer}>
      {" "}
      <div
        className={styles.microFooterButton}
        onClick={() => {
          toggleScreen();
        }}
      >
        <TopIcon />
      </div>
    </div>
  );
}
