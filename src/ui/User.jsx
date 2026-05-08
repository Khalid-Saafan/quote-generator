import styles from "./User.module.scss";
import UserAvatar from "./UserAvatar";
import UserNotifications from "./UserNotifications";
import UserSettings from "./UserSettings";

function User() {
  return (
    <div className={styles.user}>
      <UserNotifications />
      <UserSettings />
      <UserAvatar />
    </div>
  );
}

export default User;
