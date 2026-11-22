import styles from "./UserProfileCard.module.css";

import Card from "./Card.jsx";

const profileWrapper = {
  boxShadow: "var(--elevation-1)",
};

function UserProfileCard({ user }) {
  const { avatarSrc, avatarDescription, handle, name } = user;

  const profileUrl = `/users/${handle}`;

  return (
    <Card style={profileWrapper}>
      <img
        className={styles["card-image"]}
        src={avatarSrc}
        alt={`${avatarDescription} (user profile photo)`}
      />

      <div className={styles.info}>
        <a href={profileUrl}>
          <h2>{name}</h2>
        </a>
      </div>
    </Card>
  );
}

export default UserProfileCard;
