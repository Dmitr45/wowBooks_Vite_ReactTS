import { ReactReaderStyle, IReactReaderStyle } from "react-reader";

type ThemeType = IReactReaderStyle & {
  baseColor: string;
};

export const A_Theme: ThemeType = {
  ...ReactReaderStyle,
  arrow: {
    ...ReactReaderStyle.arrow,
    color: "#7A4D6A",
  },
  arrowHover: {
    ...ReactReaderStyle.arrowHover,
    color: "#7A4D6A",
  },
  readerArea: {
    ...ReactReaderStyle.readerArea,
    backgroundColor: "#3D2736",
    transition: undefined,
  },
  titleArea: {
    ...ReactReaderStyle.titleArea,
    color: "#7A4D6A",
  },
  tocArea: {
    ...ReactReaderStyle.tocArea,
    background: "#3D2736",
  },
  tocButtonExpanded: {
    ...ReactReaderStyle.tocButtonExpanded,
    background: "#3D2736",
  },
  tocButtonBar: {
    ...ReactReaderStyle.tocButtonBar,
    background: "#7A4D6A",
  },
  tocButton: {
    ...ReactReaderStyle.tocButton,
    color: "#7A4D6A",
  },
  baseColor: "#fff",
};
