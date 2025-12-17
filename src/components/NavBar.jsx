import { NavLink } from "react-router-dom";
import styles from "../css/navbar.module.css";

const NavBar = () => {
  return (
    <div className={styles.container}>
      <p className={styles.logo}>Logo</p>
      <div className={styles.linkContainer}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? styles.linkSelected : styles.link
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? styles.linkSelected : styles.link
          }
        >
          Team
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? styles.linkSelected : styles.link
          }
        >
          Contact
        </NavLink>
      </div>
    </div>
  );
};

export default NavBar;
