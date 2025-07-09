import { useState } from "react";
import Modal from "react-modal";
import styles from "./header.module.scss";
import { Timer } from "./Timer.tsx";
import { Coin } from "./Coin.tsx";

import { useInterface } from "../../store/storeInterface";
import { useStoreBook } from "../../store/storeBook";
import { SettingsIcon, BeckIcon, TopIcon, ClockIcon, LIcon } from "../Svg/icon";
import { ModalSetting } from "../ModalSetting/";
import { ProgressBar } from "../ProgressBar/index.tsx";

export function HeaderReader() {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const openModal = () => {
    setModalIsOpen(true);
  };
  const closeModal = () => {
    setModalIsOpen(false);
  };

  //@ts-expect-error&&&
  const { toggleScreen } = useInterface();
  const { resetTotalTime, titleChapter, progress } = useStoreBook();

  return (
    <div className={styles.headerContainer}>
      <div className={styles.flexContainer}>
        <div
          className={`${styles.button} ${styles.buttonDesk}`}
          onClick={() => {
            toggleScreen();
          }}
        >
          <TopIcon />
        </div>
        <div className={styles.separator}></div>

        <div className={styles.button}>
          <BeckIcon />
        </div>

        <div className={styles.AppContainer}>
          <img src="/AppStore.png" alt="App Store" />
        </div>

        <div
          className={`${styles.button} ${modalIsOpen ? styles.noActive : ""}`}
          onClick={modalIsOpen ? closeModal : openModal}
        >
          <SettingsIcon />
        </div>
        <div className={styles.titleGap}></div>
        <div className={styles.headerTitle + " " + styles.textBackground}>
          {titleChapter}
        </div>

        <div className={styles.clock}>
          <div className={styles.button} onClick={resetTotalTime}>
            <ClockIcon />
          </div>
          <span>
            <Timer />
          </span>
        </div>
        <div className={styles.licon}>
          <div className={styles.button}>
            <LIcon />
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
