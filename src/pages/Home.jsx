import { useNavigate } from "react-router-dom";
import Btn from "../components/Btn";
import NavBar from "../components/NavBar";
import styles from "../css/home.module.css";
import model from "../images/girl.png";
import Icon from "../components/Icon";
import { BsTwitterX } from "react-icons/bs";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const Home = () => {
  const navigate = useNavigate();

  const handleGoToAbout = () => {
    navigate("/about");
  };

  const handleGoToContact = () => {
    navigate("/contact");
  };

  return (
    <div className={styles.pageWrapper}>
      <NavBar />
      <div className={styles.container}>
        <div>
          <h1 className={styles.heading}>Hi, I'm Emmy Rose</h1>
          <h2 className={styles.subheading}>
            WEB <span className={styles.purple}>DESIGNER</span>
          </h2>
          <p className={styles.infoText}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque,
            sint enim nulla temporibus eligendi eum, aspernatur ipsam quod
            veniam distinctio possimus libero rerum laborum unde doloremque
            explicabo quaerat a? Placeat?
          </p>
          <div className={styles.btnContainer}>
            <Btn
              styles={styles.btnFill}
              text="About Me"
              onClick={handleGoToAbout}
            />
            <Btn
              styles={styles.btnOutline}
              text="Contact Me"
              onClick={handleGoToContact}
            />
          </div>
          <div className={styles.iconContainer}>
            <Icon icon={<FaFacebookF />} link="https://www.facebook.com/" />
            <Icon icon={<FaInstagram />} link="https://www.instagram.com/" />
            <Icon icon={<BsTwitterX />} link="https://x.com/" />
          </div>
        </div>
        <div className={styles.rightContainer}>
          <img src={model} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Home;
