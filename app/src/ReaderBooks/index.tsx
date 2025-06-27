import { useCallback, useEffect, useMemo, useState } from "react";
import Modal from "react-modal";
import style from "./reader.module.scss";
import { useInterface } from "./store/storeInterface";
import { ThemesObj } from "./components/ReactReader/themes/themes";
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
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const openModal = () => {
    setModalIsOpen(true);
  };
  const closeModal = () => {
    setModalIsOpen(false);
  };

  const [size, setSize] = useState<number>(16);
  const [theme, setTheme] = useState(ThemesObj.a);
  //@ts-expect-error &&&
  const storeFontSize = useInterface((state) => state.storeFontSize);
  //@ts-expect-error &&&
  const themeLabe = useInterface((state) => state.storeTheme);
  //@ts-expect-error&&&
  // const isFullScreen = useInterface((state) => state.isFullScreen);
  //@ts-expect-error&&&
  //const toggleScreen = useInterface((state) => state.toggleScreen);

  const [renderBook, setRenderBook] = useState(<>...</>);

  useEffect(() => {
    setTheme(() => {
      switch (themeLabe) {
        case "a":
          return ThemesObj.a;
          break;
        case "b":
          return ThemesObj.b;
          break;
        case "c":
          return ThemesObj.c;
          break;
        case "d":
          return ThemesObj.d;
          break;
        default:
          return ThemesObj.a;
      }
    });
  }, [themeLabe]);

  useEffect(() => {
    setSize(storeFontSize);
  }, [storeFontSize]);

  useEffect(() => {
    setRenderBook(
      <Reader
        book={"/books/Upravlenie_Haosom.epub"}
        location={1}
        theme={theme}
        size={size}
        color={theme.baseColor}
      />
    );
  }, [size, theme]);

  const Push = useCallback(() => {
    return renderBook;
  }, [renderBook]);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: theme.baseBackground,
      }}
    >
      <div
        className={style.readerContainer}
        style={{
          backgroundColor: theme.baseBackground,
        }}
      >
        <div className={style.readerHeader}>
          {" "}
          <div className={style.button} onClick={openModal}>
            <SettingsIcon />
          </div>
          <div className={style.button}>
            <BeckIcon />
          </div>
          <div
            className={style.button}
            // onClick={() => {
            //   toggleScreen();
            // }}
          >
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
        <div
          className={style.readerContent}
          style={{
            backgroundColor: theme.baseBackground,
            //flex: "0 0 100%",
          }}
        >
          <Push />
        </div>
        <div className={style.readerFooter}>
          Books and Marketplace in development, please wait!
        </div>
      </div>
    </div>
  );
}
