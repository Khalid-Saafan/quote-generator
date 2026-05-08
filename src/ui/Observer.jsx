import { useIsMobile } from "../hooks/useIsMobile";
import styles from "./Observer.module.scss";
import Tag from "./Tag";
function Observer({ ref }) {
  const { IsMobile } = useIsMobile();
  if (IsMobile) return <div ref={ref} className={styles.Observer}></div>;
  return (
    <div ref={ref} className={styles.Observer}>
      <Tag label="load more quotes" />
    </div>
  );
}

export default Observer;
