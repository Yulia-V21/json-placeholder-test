import { NavLink } from "react-router-dom";
import "./Header.css";
const Header = () => {
  return (
    <div className="header">
      <NavLink className={"header_link"} to={"/"}>Home</NavLink>
      <NavLink className={"header_link"} to={"/posts"}>Posts</NavLink>
      <NavLink className={"header_link"} to={"/users"}>Users</NavLink>
    </div>
  );
};
export default Header;
