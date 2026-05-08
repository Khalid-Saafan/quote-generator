import styles from "./Logo.module.scss";

function Logo() {
  return (
    <div className={styles.logo}>
      <h2>The Archive</h2>
      <p>Silent gallery</p>
    </div>
  );
}

export default Logo;
