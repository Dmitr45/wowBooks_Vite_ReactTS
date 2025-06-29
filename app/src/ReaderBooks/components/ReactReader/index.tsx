import { useState, useRef, useEffect } from "react";
import { ReactReader, IReactReaderStyle } from "react-reader";
import { type Rendition } from "epubjs";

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

export function Reader(readerInit: IReaderInit) {
  const [location, setLocation] = useState<string | number>(1);
  const rendition = useRef<Rendition | undefined>(undefined);
  useEffect(() => {
    console.log(location);
  }, [location]);
  return (
    <div
      style={{
        height: "100%",
        backgroundColor: readerInit.theme.baseBackground,
      }}
    >
      <ReactReader
        url={readerInit.book}
        location={readerInit.location}
        locationChanged={(loc: string) => setLocation(loc)}
        readerStyles={readerInit.theme}
        getRendition={(_rendition) => {
          rendition.current = _rendition;
          rendition.current.themes.fontSize(readerInit.size + "px");
          rendition.current.themes.override("color", readerInit.color);
        }}
      />
    </div>
  );
}
