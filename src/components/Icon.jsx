import { Link } from "react-router-dom";
import styles from "../css/icon.module.css";

const Icon = ({ icon, link }) => {
  return (
    <Link target="_blank" to={link} className={styles.iconContainer}>
      {icon}
    </Link>
  );
};

export default Icon;
