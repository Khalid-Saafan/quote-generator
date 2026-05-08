import { Outlet } from "react-router-dom";
import styles from "./AppLayout.module.scss";
import Header from "./Header";
import SideNav from "./SideNav";

function AppLayout() {
  return (
    <div className={styles.applayout}>
      <Header />
      <SideNav />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
