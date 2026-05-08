import styles from "./UserNotifications.module.scss";

import { HiOutlineBell } from "react-icons/hi2";

function UserNotifications() {
  return (
    <button className={styles.notifications}>
      <HiOutlineBell />
    </button>
  );
}

export default UserNotifications;
