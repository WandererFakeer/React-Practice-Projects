import userProfiles from "../data.js";

import ProfileHeader from "./ProfileHeader.jsx";

import Badge from "./Badge.jsx";

function App() {
  return (
    <main className="profiles">
      {userProfiles.map(
        ({ id, imageSrc, imageAlt, name, joinDate, badges }) => {
          return (
            <article key={id} className="profile-card">
              <ProfileHeader
                imageSrc={imageSrc}
                imageAlt={imageAlt}
                name={name}
                joinDate={joinDate}
              />
              <Badge array={badges} />
            </article>
          );
        },
      )}
    </main>
  );
}

export default App;
