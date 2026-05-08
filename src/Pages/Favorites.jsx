import { useFavorites } from "../features/favorites/useFavorites";
import HeroQuoteCard from "../ui/HeroQuoteCard";
import Quote from "../ui/Quote";
import QuoteActions from "../ui/QuoteActions";
import SaveFavorites from "../ui/SaveFavorites";
import Spinner from "../ui/Spinner";
import Tooltip from "../ui/Tooltip";
import styles from "./Favorites.module.scss";

function Favorites() {
  const { items: favoriteQuotes } = useFavorites("favorite-quotes");
  return (
    <section className={styles.Favorites}>
      {favoriteQuotes.map((favoriteQuote) => (
        <HeroQuoteCard key={favoriteQuote.id}>
          <Quote quote={favoriteQuote} />
          <QuoteActions className="pushRight">
            <SaveFavorites quote={favoriteQuote} />
          </QuoteActions>
        </HeroQuoteCard>
      ))}
    </section>
  );
}

export default Favorites;
