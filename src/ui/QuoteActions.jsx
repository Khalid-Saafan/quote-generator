import styles from "./QuoteActions.module.scss";
import clsx from "clsx";

function QuoteActions({ className, children }) {
  const prop = clsx(styles.quoteActions, className ?? "");
  return (
    <>
      <div className={prop}>{children}</div>
    </>
  );
}

export default QuoteActions;
