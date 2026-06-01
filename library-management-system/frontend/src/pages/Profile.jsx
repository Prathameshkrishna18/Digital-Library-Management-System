function Profile() {

  const name = localStorage.getItem("name");

  const email = localStorage.getItem("email");

  return (

    <div className="profile-page">

      <div className="profile-card">

        <h1>{name}</h1>

        <p>{email}</p>

      </div>

    </div>

  );
}

export default Profile;