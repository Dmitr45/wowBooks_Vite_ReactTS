import style from "../styles.module.scss";

export function Test() {
  return (
    <div className={style.page}>
      <div className={style.logo}>
        Wow<span>Books</span>
      </div>
      <div style={{ color: "#fff" }}>|</div>
      <div>Books and Marketplace in development, please wait!</div>
    </div>
  );
}
