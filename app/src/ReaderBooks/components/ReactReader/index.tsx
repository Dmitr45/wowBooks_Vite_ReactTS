import { useRef, useEffect, useState } from "react";
import { ReactReader, IReactReaderStyle } from "react-reader";
import { type Rendition } from "epubjs";
import { useStoreBook } from "../../store/storeBook";
import { useMediaQuery } from "react-responsive";

import type { NavItem, Contents } from "epubjs";
import { Fonts } from "../../fonts/fonts.ts";

export type ThemeType = IReactReaderStyle & {
  baseColor: string;
  baseBackground: string;
};

interface IReaderInit {
  book: string;
  theme: ThemeType;
  size: number;
  location: number;
  color: string;
  fontFamily: string;
}

interface IReaderStatus {
  numberPage: number;
  totalPage: number;
  idChapter: string | undefined;
  totalChapter?: number;
  nameChapter: string | undefined;
}

export function Reader(readerInit: IReaderInit) {
  const { location, setLocation, addTotalTime } = useStoreBook();
  const isMobile = useMediaQuery({ query: `(max-width: 600px)` });

  const rendition = useRef<Rendition | undefined>(undefined);
  const [startSession, setStartSession] = useState(Date.now());
  const [page, setPage] = useState<IReaderStatus>();
  const toc = useRef<NavItem[]>([]);
  const [epubOption, setEpubOption] = useState<{
    allowPopups: boolean;
    allowScriptedContent: boolean;
    flow?: string;
    manager?: string;
  }>({
    allowPopups: true,
    allowScriptedContent: true,
  });

  useEffect(() => {
    console.log(`numberPage: ${page?.numberPage},
      totalPage: ${page?.totalPage},
      idChapter: ${page?.idChapter},
      totalChapter: ${page?.totalChapter},
      nameChapter: ${page?.nameChapter}`);
  }, [location]);

  useEffect(() => {
    const timer = setInterval(() => {
      const currentTime = Date.now();
      if (currentTime > startSession) {
        addTotalTime(currentTime - startSession);
      }
      setStartSession(currentTime);
    }, 1000);

    return () => clearInterval(timer);
  }, [addTotalTime, startSession]);

  useEffect(() => {
    setEpubOption(
      !isMobile
        ? {
            allowPopups: true, // Adds `allow-popups` to sandbox-attribute
            allowScriptedContent: true, // Adds `allow-scripts` to sandbox-attribute
          }
        : {
            allowPopups: true, // Adds `allow-popups` to sandbox-attribute
            allowScriptedContent: true, // Adds `allow-scripts` to sandbox-attribute
            flow: "scrolled",
            manager: "continuous",
          }
    );
  }, [isMobile]);

  return (
    <div
      style={{
        height: "100%",
        backgroundColor: readerInit.theme.baseBackground,
      }}
    >
      <ReactReader
        url={readerInit.book}
        location={location} //{readerInit.location}
        locationChanged={(loc: string) => {
          //@ts-expect-error&&&
          setLocation(loc);
          if (rendition.current && toc.current) {
            const { displayed, href } = rendition.current.location.start;
            const chapter = toc.current.find((item) => item.href === href);
            setPage({
              numberPage: displayed.page,
              totalPage: displayed.page,
              idChapter: chapter?.id,
              nameChapter: chapter?.label,
            });
          }
        }}
        readerStyles={readerInit.theme}
        epubOptions={epubOption}
        showToc={false} // показывает оглавление
        //swipeable={window.screen.width <= 600 ? true : false} // включает смахивание влево/вправо с помощью react-swipeable.
        pageTurnOnScroll={window.screen.width > 600 ? true : false} //Setting true for enabling page change on scroll ( Works neatly for paginated document, not for scrolled documents )
        getRendition={(_rendition) => {
          rendition.current = _rendition;
          rendition.current.themes.fontSize(readerInit.size + "px");
          rendition.current.themes.override("color", readerInit.color);
          //===========================ADD FONTS===========================
          _rendition.hooks.content.register((contents: Contents) => {
            const document = contents.window.document;
            console.log("document", document);
            if (document) {
              const css = Fonts;
              const style = document.createElement("style");
              style.appendChild(document.createTextNode(css + "\n"));
              document.head.appendChild(style);
            }
          });
          //===============================================================

          rendition.current.themes.register("custom", {
            h1: {
              "font-family": readerInit.fontFamily,
            },
            p: {
              "font-family": readerInit.fontFamily,
              "text-align": "left",
              "margin-top": "2em !important",
            },
            b: {
              "font-family": readerInit.fontFamily,
            },
            html: {
              width: "100% !important",
            },
            body: {
              "width-max": "1000px !important",
              "column-width": "796px !important",
              //width: "100% !important",
            },
            button: {
              display: "none",
            },

            div: isMobile
              ? {
                  position: "absolute",
                  width: "100vw !important",
                  inset: "0px 0px 0px 0px",
                }
              : {},
          });
          rendition.current.themes.select("custom");
        }}
      />
    </div>
  );
}
