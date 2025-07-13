import { useCallback, useEffect, useState } from "react";

import style from "./reader.module.scss";

import { useInterface } from "./store/storeInterface";

import { ThemesObj } from "./components/ReactReader/themes/themes";
import { HeaderReader } from "./components/Header/Header";
import { MicroHeaderReader } from "./components/Header/MicroHeader";
import { Reader } from "./components/ReactReader";
import { FooterReader } from "./components/Footer/Footer";

export function ReaderBooks(props: { linkBook: string }) {
  const [size, setSize] = useState<number>(16);
  const [theme, setTheme] = useState(ThemesObj.a);

  // @ts-expect-error TS2322
  const { storeFont, storeFontSize, storeTheme, isFullScreen } = useInterface();

  const [renderBook, setRenderBook] = useState(<>...</>);

  useEffect(() => {
    setTheme(() => {
      switch (storeTheme) {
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
  }, [storeTheme]);

  useEffect(() => {
    setSize(storeFontSize);
  }, [storeFontSize]);

  const HEADER_HEIGHT = isFullScreen ? 50 : 60;
  const FOOTER_HEIGHT = isFullScreen ? 0 : 100;
  const horizontalPadding = 15;

  useEffect(() => {
    setRenderBook(
      <Reader
        book={props.linkBook}
        theme={theme}
        size={size}
        color={theme.baseColor}
        fontFamily={storeFont}
      />
    );
  }, [size, theme, storeFont]);

  const Push = useCallback(() => {
    return renderBook;
  }, [renderBook]);

  return (
    <div
      style={{
        // width: "100%",
        // height: "100%",
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        backgroundColor: theme.baseBackground,
      }}
    >
      <div
        className={style.readerContainer}
        style={{
          backgroundColor: theme.baseBackground,
        }}
      >
        {isFullScreen ? <MicroHeaderReader /> : <HeaderReader />}

        <main
          style={{
            marginTop: HEADER_HEIGHT,
            marginBottom: FOOTER_HEIGHT,
            flexGrow: 1,
            overflowY: "hidden",
            backgroundColor: theme.baseBackground,
          }}
        >
          <Push />
        </main>

        {!isFullScreen && (
          <footer
            style={{
              position: "fixed",
              bottom: 0,
              left: 0,
              right: 0,
              height: FOOTER_HEIGHT,
              paddingLeft: horizontalPadding,
              paddingRight: horizontalPadding,
              backgroundColor: theme.baseBackground,
              zIndex: 1000,
              overflow: "hidden",
              boxSizing: "border-box",
            }}
          >
            <FooterReader />
          </footer>
        )}
      </div>
    </div>
  );
}
