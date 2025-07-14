import { useCallback, useEffect, useState } from "react";

import style from "./reader.module.scss";

import { useInterface } from "./store/storeInterface";

import { ThemesObj } from "./components/ReactReader/themes/themes";
import { HeaderReader } from "./components/Header/Header";
import { MicroHeaderReader } from "./components/Header/MicroHeader";
import { Reader } from "./components/ReactReader";
import { FooterReader } from "./components/Footer/Footer";
import { MicroFooterReader } from "./components/Footer/MicroFooter";
import { useMediaQuery } from "react-responsive";

export function ReaderBooks(props: { linkBook: string }) {
  const [size, setSize] = useState<number>(16);
  const [theme, setTheme] = useState(ThemesObj.a);
  const isMobile: boolean = useMediaQuery({ query: "(max-width: 600px)" });

  // @ts-expect-error TS2322
  const { storeFont, storeFontSize, storeTheme, isFullScreen, innerHeight } =
    useInterface();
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

  // const HEADER_HEIGHT = isFullScreen ? 50 : 60;
  // const FOOTER_HEIGHT = isFullScreen ? 0 : 100;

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
        width: "100%",
        height: "100%",
        backgroundColor: theme.baseBackground,
      }}
    >
      <div
        className={style.readerContainer}
        style={{
          backgroundColor: theme.baseBackground,
          height: innerHeight,
        }}
      >
        {isFullScreen ? (
          isMobile ? (
            ""
          ) : (
            <MicroHeaderReader />
          )
        ) : (
          <HeaderReader />
        )}
        <div
          className={style.readerContent}
          style={{
            flexGrow: 1,
            backgroundColor: theme.baseBackground,
          }}
        >
          <Push />
        </div>
        {isFullScreen ? (
          isMobile ? (
            <MicroFooterReader />
          ) : (
            " "
          )
        ) : (
          <FooterReader />
        )}
      </div>
    </div>
  );
}
