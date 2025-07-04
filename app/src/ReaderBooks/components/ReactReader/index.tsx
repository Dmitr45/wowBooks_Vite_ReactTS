import { useRef, useEffect, useState } from "react";
import { ReactReader, IReactReaderStyle } from "react-reader";
import { type Rendition } from "epubjs";
import { useStoreBook } from "../../store/storeBook";
import { useInterface } from "../../store/storeInterface";
import type { NavItem } from "epubjs";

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
}

interface IReaderStatus {
  numberPage: number;
  totalPage: number;
  idChapter: string | undefined;
  totalChapter: number;
  nameChapter: string | undefined;
}

export function Reader(readerInit: IReaderInit) {
  const { location, setLocation, addTotalTime } = useStoreBook();
  //@ts-expect-error &&&
  const { storeFont } = useInterface();
  const rendition = useRef<Rendition | undefined>(undefined);
  const [startSession, setStartSession] = useState(Date.now());
  const [page, setPage] = useState<IReaderStatus>();
  const toc = useRef<NavItem[]>([]);
  const WidthScreen = window.screen.width;
  console.log(WidthScreen);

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
              totalChapter: toc.current.length,
              nameChapter: chapter?.label,
            });
          }
        }}
        readerStyles={readerInit.theme}
        showToc={true} // показывает оглавление
        //tocChanged={(arr = setArrChapter(arr))} // когда читатель просканирует книгу, вы получите массив с главами
        //swipeable={true} // включает смахивание влево/вправо с помощью react-swipeable.
        // epubOptions={{
        //   flow: "scrolled",
        //   manager: "continuous",
        // }}
        // epubOptions={{
        //   flow: "paginated",
        // }}
        swipeable={window.screen.width <= 600 ? true : false} // включает смахивание влево/вправо с помощью react-swipeable.
        pageTurnOnScroll={window.screen.width > 600 ? true : false} //Setting true for enabling page change on scroll ( Works neatly for paginated document, not for scrolled documents )
        getRendition={(_rendition) => {
          rendition.current = _rendition;
          rendition.current.themes.fontSize(readerInit.size + "px");
          rendition.current.themes.override("color", readerInit.color);
          rendition.current.themes.register("custom", {
            p: {
              "font-family": storeFont,
            },
          });
          rendition.current.themes.select("custom");
        }}
      />
    </div>
  );
}
