function Navbar() {

  return (

    <div className="navbar glass">

      <div className="left">

        <input
          type="text"
          placeholder="Search dashboard..."
          className="search"
        />

      </div>

      <div className="right">

        <button
          className="notify"
        >

          🔔

        </button>

        <div
          className="avatar"
        >

          G

        </div>

      </div>

    </div>

  );

}

export default Navbar;