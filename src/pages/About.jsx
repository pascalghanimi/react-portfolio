import Card from "../components/Card";
import NavBar from "../components/NavBar";
import styles from "../css/about.module.css";
import team1 from "../images/team1.jpg";
import team2 from "../images/team2.jpg";
import team3 from "../images/team3.jpg";
import team4 from "../images/team4.jpg";

const About = () => {
  return (
    <div className={styles.pageWrapper}>
      <NavBar />
      <div className={styles.container}>
        <h1 className={styles.heading}>Our Team</h1>
        <p className={styles.infoText}>
          Lorem ipsum dolor sit, amet consectetur.
        </p>
        <div className={styles.cardContainer}>
          <Card profile={team1} name="Anna" role="CEO" />
          <Card profile={team2} name="Peter" role="Computer Science" />
          <Card profile={team3} name="Alex" role="Sports Science" />
          <Card profile={team4} name="Felix" role="Social Media" />
        </div>
      </div>
    </div>
  );
};

export default About;
