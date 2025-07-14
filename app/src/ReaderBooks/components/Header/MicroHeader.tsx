import styles from "./header.module.scss";
import { TopIcon } from "../Svg/icon";
import { useInterface } from "../../store/storeInterface";

export function MicroHeaderReader() {
  //@ts-expect-error&&&
  const toggleScreen = useInterface((state) => state.toggleScreen);
  return (
    <div className={styles.microHeaderContainer}>
      {" "}
      <div className={styles.flexContainer}>
        <div
          className={styles.button}
          onClick={() => {
            toggleScreen();
          }}
          style={{ opacity: 0.2 }}
        >
          <TopIcon />
        </div>
      </div>{" "}
    </div>
  );
}
