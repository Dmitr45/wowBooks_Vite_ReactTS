import { useState } from "react";
import Modal from "react-modal";
import styles from "./header.module.scss";
import { Timer } from "../Timer/Timer.tsx";
import { Cointer } from "../Timer/Cointer.tsx";
import { useInterface } from "../../store/storeInterface";

import { SettingsIcon, BeckIcon, TopIcon, ClockIcon, LIcon } from "../Svg/icon";
import { ModalSetting } from "../ModalSetting/";

export function HeaderReader() {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const openModal = () => {
    setModalIsOpen(true);
  };
  const closeModal = () => {
    setModalIsOpen(false);
  };

  //@ts-expect-error&&&
  const toggleScreen = useInterface((state) => state.toggleScreen);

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
          onClick={openModal}
        >
          <SettingsIcon />
        </div>
        <div className={styles.headerTitle + " " + styles.textBackground}>
          Title
        </div>
        <div className={styles.clock}>
          <div className={styles.button}>
            <ClockIcon />
          </div>
          <span>
            <Timer sec={690} />
          </span>
        </div>
        <div className={styles.licon}>
          <div className={styles.button}>
            <LIcon />
          </div>
          <span>
            <Cointer sec={690} />
          </span>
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
