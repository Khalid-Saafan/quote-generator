import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import styles from "./Search.module.scss";
function debouncedSearch(fn, delay) {
  let timeoutId;

  return function (...args) {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

function Search() {
  return (
    <form className={styles.search}>
      <div className={styles.search__row}>
        <input type="search" placeholder="Search the archive..." />
        <button className={styles.search__icon}>
          <HiOutlineMagnifyingGlass />
        </button>
      </div>
    </form>
  );
}

export default Search;
