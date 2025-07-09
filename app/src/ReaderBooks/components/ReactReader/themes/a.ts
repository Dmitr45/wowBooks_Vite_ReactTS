import { ReactReaderStyle } from "react-reader";
// @ts-expect-error: 1
import { ThemeType } from "../";

export const A_Theme: ThemeType = {
  ...ReactReaderStyle,

  arrow: {
    ...ReactReaderStyle.arrow,
    color: "#fff",
    display: "none",
  },
  arrowHover: {
    ...ReactReaderStyle.arrowHover,
    color: "#fff",
    display: "none",
  },
  readerArea: {
    ...ReactReaderStyle.readerArea,
    backgroundColor: "#000",
    transition: undefined,
  },
  titleArea: {
    ...ReactReaderStyle.titleArea,
    color: "#fff",
  },
  tocArea: {
    ...ReactReaderStyle.tocArea,
    background: "#000",
  },
  tocButtonExpanded: {
    ...ReactReaderStyle.tocButtonExpanded,
    background: "#000",
  },
  tocButtonBar: {
    ...ReactReaderStyle.tocButtonBar,
    background: "#fff",
  },
  tocButton: {
    ...ReactReaderStyle.tocButton,
    color: "#fff",
  },
  baseColor: "#fff",
  baseBackground: "#000",
};
