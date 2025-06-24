import style from "./reader.module.scss";

export function ReaderBooks() {
  return (
    <div className={style.readerContainer}>
      <div className={style.readerHeader}></div>
      <div className={style.readerContent}>
        Wow<span>Books</span>
      </div>

      <div className={style.readerFooter}>
        Books and Marketplace in development, please wait!
      </div>
    </div>
  );
}
