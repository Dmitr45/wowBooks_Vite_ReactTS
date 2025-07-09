import { ReactReaderStyle } from "react-reader";
// @ts-expect-error: 1

import { ThemeType } from "../";

export const C_Theme: ThemeType = {
  ...ReactReaderStyle,
  arrow: {
    ...ReactReaderStyle.arrow,
    color: "#6E422E",
    display: "none",
  },
  arrowHover: {
    ...ReactReaderStyle.arrowHover,
    color: "#6E422E",
  },
  readerArea: {
    ...ReactReaderStyle.readerArea,
    backgroundColor: "#F5EFDD",
    transition: undefined,
  },
  titleArea: {
    ...ReactReaderStyle.titleArea,
    color: "#6E422E",
  },
  tocArea: {
    ...ReactReaderStyle.tocArea,
    background: "#F5EFDD",
  },
  tocButtonExpanded: {
    ...ReactReaderStyle.tocButtonExpanded,
    background: "#F5EFDD",
  },
  tocButtonBar: {
    ...ReactReaderStyle.tocButtonBar,
    background: "#6E422E",
  },
  tocButton: {
    ...ReactReaderStyle.tocButton,
    color: "#6E422E",
  },
  baseColor: "#6E422E",
  baseBackground: "#F5EFDD",
};
