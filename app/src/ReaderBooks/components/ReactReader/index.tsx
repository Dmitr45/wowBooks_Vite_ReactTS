import { useState, useRef, useEffect } from "react";
import { ReactReader, ReactReaderStyle, IReactReaderStyle } from "react-reader";
import { type Rendition } from "epubjs";
import { ThemesObj } from "./themes/themes";
import { useInterface, IStoreInterface } from "../../store/storeInterface";

//   const themes = rendition.themes;
//   switch (theme) {
//     case "a": {
//       themes.override("color", "#fff");
//       themes.override("background", "#3D2736");
//       themes.fontSize("16px");
//       themes.override("font-family", "OpenDyslexic");
//       break;
//     }
//     case "b": {
//       themes.override("color", "#F5EFDD");
//       themes.override("background", "#513748");
//       themes.fontSize("16px");
//       themes.override("font-family", "OpenDyslexic");
//       break;
//     }
//     case "c": {
//       themes.override("color", "#6E422E");
//       themes.override("background", "#F5EFDD");
//       themes.fontSize("16px");
//       themes.override("font-family", "OpenDyslexic");
//       break;
//     }
//     case "d": {
//       themes.override("color", "#000");
//       themes.override("background", "#fff");
//       themes.fontSize("16px");
//       themes.override("font-family", "OpenDyslexic");
//       break;
//     }
//   }
// }

// const A_Theme: IReactReaderStyle = {
//   ...ReactReaderStyle,
//   arrow: {
//     ...ReactReaderStyle.arrow,
//     color: "white",
//   },
//   arrowHover: {
//     ...ReactReaderStyle.arrowHover,
//     color: "#ccc",
//   },
//   readerArea: {
//     ...ReactReaderStyle.readerArea,
//     backgroundColor: "#3D2736",
//     transition: undefined,
//   },
//   titleArea: {
//     ...ReactReaderStyle.titleArea,
//     color: "#ccc",
//   },
//   tocArea: {
//     ...ReactReaderStyle.tocArea,
//     background: "#3D2736",
//   },
//   tocButtonExpanded: {
//     ...ReactReaderStyle.tocButtonExpanded,
//     background: "#3D2736",
//   },
//   tocButtonBar: {
//     ...ReactReaderStyle.tocButtonBar,
//     background: "#fff",
//   },
//   tocButton: {
//     ...ReactReaderStyle.tocButton,
//     color: "white",
//   },
// };

// const B_Theme: IReactReaderStyle = {
//   ...ReactReaderStyle,
//   arrow: {
//     ...ReactReaderStyle.arrow,
//     color: "white",
//   },
//   arrowHover: {
//     ...ReactReaderStyle.arrowHover,
//     color: "#ccc",
//   },
//   readerArea: {
//     ...ReactReaderStyle.readerArea,
//     backgroundColor: "#513748",
//     transition: undefined,
//   },
//   titleArea: {
//     ...ReactReaderStyle.titleArea,
//     color: "#ccc",
//   },
//   tocArea: {
//     ...ReactReaderStyle.tocArea,
//     background: "#513748",
//   },
//   tocButtonExpanded: {
//     ...ReactReaderStyle.tocButtonExpanded,
//     background: "#513748",
//   },
//   tocButtonBar: {
//     ...ReactReaderStyle.tocButtonBar,
//     background: "#fff",
//   },
//   tocButton: {
//     ...ReactReaderStyle.tocButton,
//     color: "white",
//   },
// };
type ThemeType = IReactReaderStyle & {
  baseColor: string;
};

export function Reader() {
  const [location, setLocation] = useState<string | number>(1);
  const rendition = useRef<Rendition | undefined>(undefined);
  const [themeNow, setThemeNow] = useState<ThemeType>(ThemesObj.a);
  const [sizeNow, setSizeNow] = useState<number>(16);
  //@ts-expect-error &&&
  const { storeFontSize }: { storeFontSize: IStoreInterface } = useInterface();

  useEffect(() => {
    setSizeNow(Number(storeFontSize));
  }, [storeFontSize]);

  return (
    <div style={{ height: "100%" }}>
      <ReactReader
        url="/books/Upravlenie_Haosom.epub"
        location={location}
        locationChanged={(loc: string) => setLocation(loc)}
        readerStyles={themeNow}
        getRendition={(_rendition) => {
          rendition.current = _rendition;
          rendition.current.themes.fontSize(sizeNow + "px");
          rendition.current.themes.override("color", themeNow.baseColor);
        }}
      />
    </div>
  );
}
