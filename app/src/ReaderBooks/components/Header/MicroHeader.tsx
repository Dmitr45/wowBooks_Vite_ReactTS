import styles from "./header.module.scss";
import { TopIcon } from "../Svg/icon";
import { useInterface } from "../../store/storeInterface";
import { useMediaQuery } from "react-responsive";

export function MicroHeaderReader() {
  const isMobile = useMediaQuery({ query: "(max-width: 600px)" });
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
          style={
            isMobile
              ? { position: "absolute", top: "80%", opacity: 0.2 }
              : { opacity: 0.2 }
          }
        >
          <TopIcon />
        </div>
      </div>{" "}
    </div>
  );
}
