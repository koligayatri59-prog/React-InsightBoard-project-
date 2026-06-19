import { useContext } from "react";

import {
  ThemeContext
} from "../context/ThemeContext";

function ThemeToggle() {

  const {
    dark,
    setDark
  } = useContext(
    ThemeContext
  );

  return (

    <button

      className="themeButton"

      onClick={() =>
        setDark(
          !dark
        )
      }

    >

      {

        dark

          ?

          "☀️ Light"

          :

          "🌙 Dark"

      }

    </button>

  );

}

export default ThemeToggle;