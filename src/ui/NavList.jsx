import styles from "./NavList.module.scss";
import { NavLink } from "react-router-dom";
import {
  HiOutlineHeart,
  HiOutlineHome,
  HiOutlineSparkles,
} from "react-icons/hi2";
import { IoCompassOutline, IoRefreshOutline } from "react-icons/io5";

function NavList() {
  return (
    <ul className={styles.navList}>
      <li>
        <NavLink className={styles.navList__link} to="/home">
          <HiOutlineHome />
          <span>Home</span>
        </NavLink>
      </li>
      <li>
        <NavLink className={styles.navList__link} to="/generate">
          <HiOutlineSparkles />
          <span>Generate</span>
        </NavLink>
      </li>
      <li>
        <NavLink className={styles.navList__link} to="/favorites">
          <HiOutlineHeart />

          <span>Favorites</span>
        </NavLink>
      </li>
      <li>
        <NavLink className={styles.navList__link} to="/explore">
          <IoCompassOutline />

          <span>Explore</span>
        </NavLink>
      </li>
    </ul>
  );
}

export default NavList;
