import styles from "./Quote.module.scss";

function Quote({ quote }) {
  const { quote: quoteText, author } = quote;
  return (
    <div className={styles.quote}>
      <h3 className={styles.quote__heading}>{quoteText}</h3>

      <div className={styles.quote__box}>
        <div className={styles.quote__desc}>
          {author !== "anonymous" ? (
            <>
              <span>written by</span>
              <p className={styles.quote__author}>{author}</p>
            </>
          ) : (
            <span>{"Anonymous Observer"}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default Quote;
