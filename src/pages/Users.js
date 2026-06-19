function Users() {

  const users = [

    {
      id: 1,
      name: "Alex"
    },

    {
      id: 2,
      name: "Sophia"
    },

    {
      id: 3,
      name: "David"
    },

    {
      id: 4,
      name: "Emma"
    }

  ];

  return (

    <div className="usersPage">

      <div className="glass">

        <h1>

          Users

        </h1>

        <div className="usersGrid">

          {

            users.map(

              (user) => (

                <div
                  key={user.id}
                  className="userCard"
                >

                  <div
                    className="userAvatar"
                  >

                    {

                      user.name[0]

                    }

                  </div>

                  <h3>

                    {user.name}

                  </h3>

                </div>

              )

            )

          }

        </div>

      </div>

    </div>

  );

}

export default Users;