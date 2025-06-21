import styles from "./footer.module.scss";

export function Footer() {
  return (
    <div className="footerContainer">
      <div className={styles.footerWrapper}>
        <div className={styles.footer}>
          <div className={styles.footerText}>
            <span>© 2025 WowBooks</span>
            <span>All rights reserved.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
