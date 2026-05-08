import styles from "./UserAvatar.module.scss";

function UserAvatar() {
  return (
    <button className={styles.user__avatar}>
      <img
        src={
          "https://img.freepik.com/premium-vector/person-with-blue-shirt-that-says-name-person_1029948-7040.jpg?semt=ais_incoming&w=740&q=80"
        }
        alt={`an avatar of ${"avatar"}`}
      />
    </button>
  );
}

export default UserAvatar;
