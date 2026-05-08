import styles from "./HeroQuoteCard.module.scss";

function HeroQuoteCard({ children }) {
  return <div className={styles.quoteCard}>{children}</div>;
}

export default HeroQuoteCard;
