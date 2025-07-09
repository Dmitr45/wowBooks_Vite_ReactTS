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
  //@ts-expect-error &&&
  const storeFontSize = useInterface((state) => state.storeFontSize);
  //@ts-expect-error &&&
  const themeLabe = useInterface((state) => state.storeTheme);
  //@ts-expect-error&&&
  const isFullScreen = useInterface((state) => state.isFullScreen);
  //@ts-expect-error&&&
  const { storeFont } = useInterface();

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
        book={props.linkBook}
        location={1}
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
        }}
      >
        {isFullScreen ? <MicroHeaderReader /> : <HeaderReader />}

        <div
          className={style.readerContent}
          style={{
            backgroundColor: theme.baseBackground,
            //flex: "0 0 100%",
          }}
        >
          <Push />
        </div>
        {isFullScreen ? <></> : <FooterReader />}
      </div>
    </div>
  );
}
