import { HiOutlineCog8Tooth } from "react-icons/hi2";

import styles from "./UserSettings.module.scss";
function UserSettings() {
  return (
    <button className={styles.settings}>
      <HiOutlineCog8Tooth />
    </button>
  );
}

export default UserSettings;
