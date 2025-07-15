import { useState } from "react";
import Modal from "react-modal";
import styles from "./header.module.scss";
import { Timer } from "./Timer.tsx";
import { Coin } from "./Coin.tsx";
import { useInterface } from "../../store/storeInterface";
import { useStoreBook } from "../../store/storeBook";
import {
  SettingsIcon,
  SettingsIconHover,
  BeckIcon,
  BeckIconHover,
  TopIcon,
  TopIconHover,
  ClockIcon,
  ClockIconHover,
  LIcon,
  LIconHover,
} from "../Svg/icon";
import { ModalSetting } from "../ModalSetting/";
import { ProgressBar } from "../ProgressBar/index.tsx";
import { MdOutlineToc } from "react-icons/md";

export function HeaderReader() {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const openModal = () => {
    setModalIsOpen(true);
  };
  const closeModal = () => {
    setModalIsOpen(false);
  };

  //@ts-expect-error&&&
  const { toggleScreen, toggleToc } = useInterface();
  const { resetTotalTime, titleChapter, progress } = useStoreBook();

  //================HOVER++++++++++++++++++++++++++++++++++
  const [hoverTopIcon, setHoverTopIcon] = useState<boolean>(false);
  const [hoverBeckIcon, setHoverBeckIcon] = useState<boolean>(false);
  const [hoverClockIcon, setHoverClockIcon] = useState<boolean>(false);
  const [hoverLIcon, setHoverLIcon] = useState<boolean>(false);
  const [hoverSettingsIcon, setHoverSettingsIcon] = useState<boolean>(false);

  //+++++++++++++++++++++++++++++++++++++++++++++++++++++++

  return (
    <div className={styles.headerContainer}>
      <div className={styles.flexContainer}>
        <div
          className={`${styles.button} ${styles.buttonDesk}`}
          onClick={() => {
            toggleScreen();
          }}
          onMouseEnter={() => setHoverTopIcon(true)}
          onMouseLeave={() => setHoverTopIcon(false)}
        >
          {hoverTopIcon ? <TopIconHover /> : <TopIcon />}
        </div>
        <div className={styles.separator}></div>

        <div
          className={styles.button}
          onMouseEnter={() => setHoverBeckIcon(true)}
          onMouseLeave={() => setHoverBeckIcon(false)}
        >
          {hoverBeckIcon ? <BeckIconHover /> : <BeckIcon />}
        </div>

        <div className={styles.AppContainer}></div>

        <div
          className={`${styles.button} ${modalIsOpen ? styles.noActive : ""}`}
          onClick={modalIsOpen ? closeModal : openModal}
          onMouseEnter={() => setHoverSettingsIcon(true)}
          onMouseLeave={() => setHoverSettingsIcon(false)}
        >
          {hoverSettingsIcon ? <SettingsIconHover /> : <SettingsIcon />}
        </div>
        <div
          className={`${styles.button}`}
          style={{ fontSize: "28px", color: "#c4a1b9" }}
          onClick={() => {
            toggleToc();
          }}
        >
          <MdOutlineToc />
        </div>
        <div className={styles.titleGap}></div>
        <div className={styles.headerTitle + " " + styles.textBackground}>
          {titleChapter}
        </div>

        <div className={styles.clock}>
          <div
            className={styles.button}
            onClick={resetTotalTime}
            onMouseEnter={() => setHoverClockIcon(true)}
            onMouseLeave={() => setHoverClockIcon(false)}
          >
            {hoverClockIcon ? <ClockIconHover /> : <ClockIcon />}
          </div>
          <span>
            <Timer />
          </span>
        </div>
        <div className={styles.licon}>
          <div
            className={styles.button}
            onMouseEnter={() => setHoverLIcon(true)}
            onMouseLeave={() => setHoverLIcon(false)}
          >
            {hoverLIcon ? <LIconHover /> : <LIcon />}
          </div>
          <span>
            <Coin />
          </span>
        </div>
      </div>
      <div className={styles.progress}>
        <div
          style={{
            margin: "0 auto",
            width: "20px",
            textAlign: "center",
            padding: "2px",
          }}
        >
          <span className={styles.textProgress}>{progress}%</span>
        </div>
        <div className={styles.progressBar}>
          <ProgressBar progress={progress} />
        </div>
      </div>
      <div style={{ backgroundColor: "blue" }}>
        <Modal
          isOpen={modalIsOpen}
          onRequestClose={closeModal}
          overlayClassName={styles.modalOverlay}
          className={styles.modalContent}
        >
          <ModalSetting />
        </Modal>
      </div>
    </div>
  );
}
