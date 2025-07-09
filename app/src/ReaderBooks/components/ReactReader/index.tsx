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
  const { location, setLocation, addTotalTime, setProgress } = useStoreBook();
  const isMobile = useMediaQuery({ query: `(max-width: 600px)` });

  const rendition = useRef<Rendition | undefined>(undefined);
  const [startSession, setStartSession] = useState(Date.now());
  const [page, setPage] = useState<IReaderStatus>();
  const toc = useRef<NavItem[]>([]);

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
    const nPage: number = page ? page.numberPage : 0;
    const nTotal: number = page ? page?.totalPage : 0;
    if (nPage !== 0 && nTotal !== 0) {
      const percent = page
        ? Math.floor((page.numberPage * 100) / page?.totalPage)
        : 0;
      setProgress(percent < 100 ? percent : 100);
    }
  }, [page]);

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
              totalPage: displayed.total,
              idChapter: chapter?.id,
              nameChapter: chapter?.label,
            });
          }
        }}
        readerStyles={readerInit.theme}
        epubOptions={
          !isMobile
            ? {
                allowPopups: true, // Adds `allow-popups` to sandbox-attribute
                //allowScriptedContent: true, // Adds `allow-scripts` to sandbox-attribute
                flow: "scrolled",
                manager: "continuous",
              }
            : {
                allowPopups: true, // Adds `allow-popups` to sandbox-attribute
                //allowScriptedContent: true, // Adds `allow-scripts` to sandbox-attribute
                flow: "scrolled",
                manager: "continuous",
              }
        }
        showToc={false} // показывает оглавление
        //swipeable={window.screen.width <= 600 ? true : false} // включает смахивание влево/вправо с помощью react-swipeable.
        //pageTurnOnScroll={window.screen.width > 600 ? true : false} // Включает перелистывание постранично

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
              style.appendChild(document.createTextNode(css));
              document.head.appendChild(style);
            }
          });
          //===============================================================

          rendition.current.themes.register("custom", {
            iframe: {
              width: "calc(100vw + 100px) !important",
            },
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
            body: isMobile
              ? {
                  "width-max": "600px !important",
                  width: "calc(100vw + 100px) !important",
                  position: "absolute",
                  left: "-50px",
                }
              : { "column-width": "796px !important", overflow: "hidden" },
            button: {
              display: "none",
            },

            div: isMobile
              ? {
                  position: "absolute",
                  width: "calc(100vw + 100px) !important",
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
