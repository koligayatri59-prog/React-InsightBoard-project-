function Profile() {

  return (

    <div className="profilePage">

      <div className="glass profileCard">

        <div className="profileAvatar">

          G

        </div>

        <h1>

          Gayatri

        </h1>

        <p>

          Frontend Developer

        </p>

        <div className="profileStats">

          <div>

            <h2>

              24

            </h2>

            <span>

              Projects

            </span>

          </div>

          <div>

            <h2>

              1.8K

            </h2>

            <span>

              Followers

            </span>

          </div>

          <div>

            <h2>

              96%

            </h2>

            <span>

              Completion

            </span>

          </div>

        </div>

        <button
          className="editButton"
        >

          Edit Profile

        </button>

      </div>

    </div>

  );

}

export default Profile;