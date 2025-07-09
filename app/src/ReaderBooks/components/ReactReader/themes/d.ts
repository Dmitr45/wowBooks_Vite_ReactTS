import { ReactReaderStyle } from "react-reader";

// @ts-expect-error TS2305
import { ThemeType } from "../";

export const D_Theme: ThemeType = {
  ...ReactReaderStyle,
  arrow: {
    ...ReactReaderStyle.arrow,
    color: "#000",
    display: "none",
  },
  arrowHover: {
    ...ReactReaderStyle.arrowHover,
    color: "#000",
  },
  readerArea: {
    ...ReactReaderStyle.readerArea,
    backgroundColor: "#fff",
    transition: undefined,
  },
  titleArea: {
    ...ReactReaderStyle.titleArea,
    color: "#000",
  },
  tocArea: {
    ...ReactReaderStyle.tocArea,
    background: "#fff",
  },
  tocButtonExpanded: {
    ...ReactReaderStyle.tocButtonExpanded,
    background: "#fff",
  },
  tocButtonBar: {
    ...ReactReaderStyle.tocButtonBar,
    background: "#000",
  },
  tocButton: {
    ...ReactReaderStyle.tocButton,
    color: "#000",
  },
  baseColor: "#000",
  baseBackground: "#fff",
};
