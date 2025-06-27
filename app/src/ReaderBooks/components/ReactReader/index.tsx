import { useState, useRef } from "react";
import { ReactReader, IReactReaderStyle } from "react-reader";
import { type Rendition } from "epubjs";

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
