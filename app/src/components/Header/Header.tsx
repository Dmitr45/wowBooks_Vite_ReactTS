import styles from "./header.module.scss";

type MessageIType = {
  type: "none" | "error" | "success" | "warning";
  message: string;
};

export function Header() {
  const messageRunStyle = (obj: MessageIType) => {
    switch (obj.type) {
      case "none":
        return { opacity: 0, background: "#fff" };
      case "error":
        return { opacity: 1, background: "#cf2069" };
      case "success":
        return { opacity: 1, background: "green" };
      case "warning":
        return { opacity: 1, background: "#fce883" };
    }
  };

  return (
    <div className={styles.headerContainer}>
      <div className={styles.header}></div>
      <div
        className={styles.error}
        style={messageRunStyle({ type: "none", message: "" })}
      >
        {/* This is where you can display error messages or notifications */ ""}
      </div>
    </div>
  );
}
