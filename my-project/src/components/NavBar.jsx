import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";
import "./NavBar.css";
const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="logo" />
        <h2>My Restaurant</h2>
      </div>

      <div className="links">
        <Link to={"/"} >
          Home
        </Link>
        <Link to={"/Food"}>
          Food
        </Link>
        <Link to={"/Drinks"}>
          Drinks
        </Link>
        <Link to={"/Desserts"}>
          Desserts
        </Link>
        <Link to={"/Hookah"}>
          Hookah
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;
