import { useIsMobile } from "../hooks/useIsMobile";
import styles from "./Tag.module.scss";

function Tag({ children, onClick, label, active = false }) {
  const { isMobile } = useIsMobile();
  return (
    <button
      className={`${styles.tag} ${active && styles["tag--active"]}`}
      onClick={onClick}
    >
      <>
        {children}
        {!isMobile && label && <span>{label}</span>}
      </>
    </button>
  );
}

export default Tag;
