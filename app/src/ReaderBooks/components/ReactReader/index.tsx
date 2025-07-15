import { useRef, useEffect, useState } from "react";
import { ReactReader, IReactReaderStyle, IEpubViewStyle } from "react-reader";
import { type Rendition, Contents, NavItem } from "epubjs";
import { useStoreBook } from "../../store/storeBook";
import { useMediaQuery } from "react-responsive";
import { Fonts } from "../../fonts/fonts.ts";
import { useInterface } from "../../store/storeInterface.ts";

interface IReaderProps {
  book: string;
  theme: ThemeType;
  size: number;

  color: string;
  fontFamily: string;
}

export type ThemeType = IReactReaderStyle & {
  baseColor: string;
  baseBackground: string;
};

interface IReaderStatus {
  numberPage: number;
  totalPage: number;
  idChapter: string | undefined;
  totalChapter?: number;
  nameChapter: string | undefined;
}

export function Reader({ book, size, color, fontFamily, theme }: IReaderProps) {
  const rendition = useRef<Rendition | undefined>(undefined);
  const isMobile = useMediaQuery({ query: "(max-width: 600px)" });
  //============================================================
  const { location, setLocation, addTotalTime, setProgress } = useStoreBook();
  //@ts-expect-error&&&
  const { innerHeight, isFullScreen, isTocOpen } = useInterface();
  const [startSession, setStartSession] = useState(Date.now());
  const [page, setPage] = useState<IReaderStatus>();
  const toc = useRef<NavItem[]>([]);

  //============================================================
  const readerStyles: IReactReaderStyle = {
    container: {
      width: "100%",
      maxHeight: "1000px",
      height: isFullScreen ? innerHeight + "px" : innerHeight - 179 + "px",
      background: theme.baseBackground,
      overflow: "hidden !important",
    },
    containerExpanded: {
      height: "100%",
      overflow: "hidden",
    },
    reader: {
      height: "100%",
      overflow: "hidden",
    },
    swipeWrapper: {
      height: "100%",
      overflow: "hidden",
    },
    readerArea: {
      margin: 0,
      padding: 0,
      height: "100%",
      overflow: "hidden !important",
    },
    prev: {
      display: "none", // скрывает кнопку назад
    },
    next: {
      display: "none", // скрывает кнопку назад
    },
    toc: {
      display: "block", // скрывает кнопку оглавления
      position: "absolute",
      top: "0px",
      left: "0px",
      width: "100%",
      height: "100%",
      zIndex: 1000,
    },
    tocBackground: {
      // фон оглавления
      background: "rgba(23, 6, 18, 1)",
      position: "absolute",
      top: "0px",
      left: "0px",
      width: "100%",
      height: "100%",
      zIndex: 1000,
    },
    arrow: {},
    arrowHover: {},
    titleArea: {
      display: "none", // скрывает заголовок
      // фон заголовка
    },
    tocArea: {
      // Блок глав
      display: "block", // isTocOpen ? "block" : "none",
      position: "absolute",
      top: isTocOpen ? "95px" : "-100%",
      padding: "160px",
      left: "5px",
      boxShadow: "0px -40px rgba(23, 6, 18, 1)",
      width: "calc(100% - 10px)",
      height: "500px",
      overflowY: "scroll",
      overflowX: "hidden",
      background: theme.baseBackground,
      zIndex: 1000,
      color: theme.baseColor,
      fontFamily: fontFamily,
      border: "3px solid #634357",
      backdropFilter: "blur(6.8px)",
      borderBottomRightRadius: "1.75rem",
      borderBottomLeftRadius: "1.75rem",
      transition: "top 0.5s ease-out",
    },
    tocAreaButton: {},
    tocButton: {},
    tocButtonExpanded: {},
    tocButtonBar: {},
    tocButtonBarTop: {},
    tocButtonBottom: {},
    loadingView: {},
  };
  //============================================================
  const epubViewStyles: IEpubViewStyle = {
    viewHolder: {
      margin: 0,
      padding: 0,
      width: "100%",
      height: "100%",
      boxSizing: "border-box",
      overflow: "hidden",
      maxWidth: "796px",
    },
    view: {
      margin: 0,
      padding: 0,
      width: "100%",
      maxWidth: "796px",
      height: "100%",
      boxSizing: "border-box",
      overflow: "hidden",
    },
  };
  //============================================================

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
        backgroundColor: theme.baseBackground,
        width: "100%",
        overflow: "hidden",
      }}
    >
      <ReactReader
        url={book}
        location={location || ""}
        locationChanged={(loc: string) => {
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
        showToc={true} // показывает оглавление
        epubOptions={{
          flow: "scrolled",
          manager: "continuous",
          allowPopups: true,
          allowScriptedContent: true,
        }}
        readerStyles={readerStyles}
        epubViewStyles={epubViewStyles}
        getRendition={(renditionInstance) => {
          rendition.current = renditionInstance;

          renditionInstance.themes.fontSize(`${size}px`);
          renditionInstance.themes.override("color", color);
          renditionInstance.themes.register("custom", {
            "*": {
              boxSizing: "border-box !important",
              fontFamily: fontFamily + " !important",
              overflow: "hidden",
            },
            html: {
              fontFamily: fontFamily,
              overflow: "hidden",
            },
            body: {
              fontFamily: fontFamily,
              margin: "0 !important",
              padding: isMobile ? "0 0 !important" : "0 0 !important",
              background: "transparent !important",
              color,
              textAlign: isMobile ? "left" : "left",
              overflow: "hidden",
              maxWidth: isMobile ? "100%" : "796px",
            },
            h1: {
              textAlign: isMobile ? "center" : "center",
              fontFamily: fontFamily,
              padding: "20px 0",
            },
            h2: {
              textAlign: isMobile ? "center" : "center",
              fontFamily: fontFamily,
            },
            h3: {
              textAlign: isMobile ? "center" : "center",
              fontFamily: fontFamily,
            },
            h4: {
              textAlign: isMobile ? "center" : "center",
              fontFamily: fontFamily,
            },
            p: {
              textAlign: isMobile ? "left" : "left",
              fontFamily: fontFamily,
            },
            a: {
              textDecoration: "none",
              color: "#291521",
              fontWeight: "700",
            },
            div: {
              textAlign: isMobile ? "left" : "left",
              fontFamily: fontFamily,
              overflow: "hidden",
            },
            section: {
              textAlign: isMobile ? "left" : "left",
              fontFamily: fontFamily,
              overflow: "hidden",
            },
            article: {
              textAlign: isMobile ? "left" : "left",
              fontFamily: fontFamily,
            },
            ".body_head": {
              textAlign: isMobile ? "left" : "left",
              display: "block",
              margin: "0 auto",
              padding: "20px 0",
              fontFamily: fontFamily,
            },
            main: {
              padding: isMobile ? "0 0" : "0 0",
              margin: "0 auto",
              maxWidth: isMobile ? "100%" : "796px",
              fontFamily: fontFamily,
              overflow: "hidden",
            },
          });

          renditionInstance.themes.select("custom");
          //===========================ADD FONTS===========================
          renditionInstance.hooks.content.register((contents: Contents) => {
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
          renditionInstance.hooks.content.register((contents: Contents) => {
            const doc = contents.document;

            Array.from(doc.querySelectorAll("link[rel='stylesheet']")).forEach(
              (el) => el.remove()
            );

            const style = doc.createElement("style");
            style.innerHTML = ` html, body, * {
            font-family: ${fontFamily} !important;
                }

            `;

            doc.head.appendChild(style);
            doc.documentElement.style.margin = "0";
            doc.documentElement.style.padding = "0";
            doc.body.style.margin = "0";
            doc.body.style.padding = "0";

            const textElements = doc.querySelectorAll(
              "p, div, section, article"
            );
            textElements.forEach((el) => {
              (el as HTMLElement).style.textAlign = isMobile ? "left" : "left";
            });

            const mainEl = doc.querySelector("main");
            if (mainEl) {
              (mainEl as HTMLElement).style.padding = isMobile
                ? "0 10px"
                : "0 50px";
              if (!isMobile) {
                (mainEl as HTMLElement).style.margin = "0 auto";
                (mainEl as HTMLElement).style.maxWidth = "800px";
              }
            }

            const h1 = doc.querySelector("h1.body_head");
            if (h1) {
              const el = h1 as HTMLElement;
              el.style.setProperty(
                "text-align",
                isMobile ? "left" : "center",
                "important"
              );
              el.style.setProperty("margin", "0 auto", "important");
              el.style.setProperty("display", "block", "important");
            }
          });
        }}
      />
      {/*================================================================*/}
      {/* <ReactReader
        url={book}
        location={location} //{location}
        locationChanged={(loc: string) => {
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
        readerStyles={theme}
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
          rendition.current.themes.fontSize(size + "px");
          rendition.current.themes.override("color", color);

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
              "font-family": fontFamily,
            },
            p: {
              "font-family": fontFamily,
              "text-align": "left",
              "margin-top": "2em !important",
            },
            b: {
              "font-family": fontFamily,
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
      /> */}
    </div>
  );
}
