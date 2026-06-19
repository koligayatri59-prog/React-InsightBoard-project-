import { useContext } from "react";

import {
  ThemeContext
} from "../context/ThemeContext";

function Settings() {

  const {
    dark,
    setDark
  } = useContext(
    ThemeContext
  );

  return (

    <div className="settingsPage">

      <div className="glass settingsCard">

        <h1>

          Settings

        </h1>

        <div className="settingItem">

          <span>

            Dark Mode

          </span>

          <button

            className="settingButton"

            onClick={() =>
              setDark(
                !dark
              )
            }

          >

            {

              dark

                ?

                "Disable"

                :

                "Enable"

            }

          </button>

        </div>

        <div className="settingItem">

          <span>

            Notifications

          </span>

          <button
            className="settingButton"
          >

            Enabled

          </button>

        </div>

        <div className="settingItem">

          <span>

            Dashboard Effects

          </span>

          <button
            className="settingButton"
          >

            Active

          </button>

        </div>

      </div>

    </div>

  );

}

export default Settings;