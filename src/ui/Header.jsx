import { Link } from "react-router-dom";
import styles from "./Header.module.scss";
import Search from "./Search";
import User from "./User";
function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.header__heading}>
        <Link to="/">The Ethereal Archive</Link>
      </div>

      <div className={styles.header__actions}>
        <Search />

        <User />
      </div>
    </header>
  );
}

export default Header;
