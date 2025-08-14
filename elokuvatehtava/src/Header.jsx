import React, { useContext } from "react";
import { UserContext } from "./Lista";

function Header() {
  const user = useContext(UserContext);
  return <h1>Tervetuloa, {user}!</h1>;
}

export default Header;