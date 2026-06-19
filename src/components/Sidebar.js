import { Link } from "react-router-dom";

import ThemeToggle from "./ThemeToggle";

function Sidebar() {

  return (

    <div className="sidebar glass">

      <div className="logo">

        🚀 InsightBoard

      </div>

      <div className="menu">

        <Link to="/">

          Dashboard

        </Link>

        <Link to="/users">

          Users

        </Link>

        <Link to="/profile">

          Profile

        </Link>

        <Link to="/settings">

          Settings

        </Link>

      </div>

      <div className="bottom">

        <ThemeToggle />

      </div>

    </div>

  );

}

export default Sidebar;