import styles from "./SideNav.module.scss";
import Logo from "./Logo";
import NavList from "./NavList";

function SideNav() {
  // Logo (div > h2, p)
  // navigation
  // create Quote Button
  return (
    <nav className={styles.nav}>
      <Logo />

      <NavList />
    </nav>
  );
}

export default SideNav;
