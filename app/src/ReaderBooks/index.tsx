import { useState } from "react";
import Modal from "react-modal";
import style from "./reader.module.scss";
import { useInterface } from "./store/storeInterface";
import { Reader } from "./components/ReactReader";
import {
  SettingsIcon,
  BeckIcon,
  TopIcon,
  ClockIcon,
  LIcon,
  ByIcon,
} from "./components/Svg/icon";
import { ModalSetting } from "./components/ModalSetting/";

export function ReaderBooks() {
  const {
    storeThemeArr,
    storeFont,
    setStoreFont,
    storeTheme,
    setStoreTheme,
    storeFontSize,
    setStoreFontSize,
  } = useInterface();

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const openModal = () => {
    setModalIsOpen(true);
  };
  const closeModal = () => {
    setModalIsOpen(false);
  };

  return (
    <div className={style.readerContainer}>
      <div className={style.readerHeader}>
        {" "}
        <div className={style.button} onClick={openModal}>
          <SettingsIcon />
        </div>
        <div className={style.button}>
          <BeckIcon />
        </div>
        <div className={style.button}>
          <TopIcon />
        </div>
        <div className={style.button}>
          <ClockIcon />
        </div>
        <div className={style.button}>
          <LIcon />
        </div>
        <div className={style.button}>
          <ByIcon />
        </div>
        <div style={{ backgroundColor: "blue" }}>
          <Modal
            isOpen={modalIsOpen}
            onRequestClose={closeModal}
            className={style.modalSetting}
            overlayClassName={style.overlayModal}
          >
            <ModalSetting />
          </Modal>
        </div>
      </div>
      <div className={style.readerContent}>
        <Reader />
      </div>
      <div className={style.readerFooter}>
        Books and Marketplace in development, please wait!
      </div>
    </div>
  );
}
