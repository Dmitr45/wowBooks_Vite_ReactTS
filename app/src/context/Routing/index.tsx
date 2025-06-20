import { useAppContext } from "../../context/ContextProvider";
import { pagesType, themeActiveType } from "../../context/types";
import { Test } from "../../pages/Test";

export function Routing() {
  const {
    themeActive,
    pageActive,
  }: { themeActive: themeActiveType; pageActive: number } = useAppContext();

  const pagesArr: pagesType = [
    <Test />, // 0
  ];

  return <div className={themeActive.section}>{pagesArr[pageActive]}</div>;
}
