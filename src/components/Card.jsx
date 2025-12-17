import styles from "../css/card.module.css";
import Social from "./Social";
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { BsTwitterX } from "react-icons/bs";

const Card = ({ profile, name, role }) => {
  return (
    <div className={styles.container}>
      <img src={profile} alt="" className={styles.profile} />
      <p className={styles.name}>{name}</p>
      <p className={styles.role}>{role}</p>
      <div className={styles.socialsContainer}>
        <Social social={<FaFacebookF />} link="https://www.facebook.com/" />
        <Social social={<FaInstagram />} link="https://www.facebook.com/" />
        <Social social={<BsTwitterX />} link="https://www.facebook.com/" />
      </div>
    </div>
  );
};

export default Card;
