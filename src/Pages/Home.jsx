import styles from "./Home.module.scss";
import HeroQuoteCard from "../ui/HeroQuoteCard";
import Spinner from "../ui/Spinner";
import { useDailyQuote } from "../features/quote/useDailyQuote";
import Quote from "../ui/Quote";
import QuoteActions from "../ui/QuoteActions";
import CopyToClipBoard from "../ui/CopyToClipBoard";
import Share from "./../ui/Share";
import SaveFavorites from "../ui/SaveFavorites";

function Home() {
  const { quote, isLoading } = useDailyQuote();
  if (isLoading) return <Spinner />;
  return (
    <section className={styles.home}>
      <div className={styles["home__overlay-top"]}></div>
      <HeroQuoteCard>
        <Quote quote={quote} />
        <QuoteActions>
          <CopyToClipBoard quote={quote} />
          <Share />
          <SaveFavorites quote={quote} />
        </QuoteActions>
      </HeroQuoteCard>
      <div className={styles["home__overlay-bottom"]}></div>
    </section>
  );
}

export default Home;
