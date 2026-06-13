import { NavLink } from "react-router-dom";
import Logo from "./Logo";
import styles from "./PageNav.module.css";
import { CiSearch } from "react-icons/ci";
import { BsCartCheck } from "react-icons/bs";

function PageNav() {
  return (
    <nav className="header">
      <Logo />

      <ul className="main-nav-list">
        <li>
          <NavLink to="/home" className="main-nav-link">
            Home
          </NavLink>
        </li>
        <li>
          <NavLink className="main-nav-link" to="/product">
            New Arrivals
          </NavLink>
        </li>
        <li>
          <NavLink className="main-nav-link" to="/product">
            Shop
          </NavLink>
        </li>

        <li>
          <NavLink className="main-nav-link" to="/help">
            Help
          </NavLink>
        </li>

        <li>
          <NavLink className="main-nav-link" to="/login">
            Account
          </NavLink>
        </li>
      </ul>
      <div className="header-icon">
        <CiSearch className="icon-height" />
        <BsCartCheck icon-height="4" />
      </div>
    </nav>
  );
}

export default PageNav;
