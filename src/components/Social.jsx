import { Link } from "react-router-dom";
import styles from "../css/social.module.css";

const Social = ({ social, link }) => {
  return (
    <Link target="_blank" to={link} className={styles.btn}>
      {social}
    </Link>
  );
};

export default Social;
