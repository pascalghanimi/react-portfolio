import { useState } from "react";
import Icon from "../components/Icon";
import NavBar from "../components/NavBar";
import styles from "../css/contact.module.css";
import { BsTwitterX } from "react-icons/bs";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  return (
    <div className={styles.pageWrapper}>
      <NavBar />
      <div className={styles.container}>
        <h1 className={styles.heading}>Contact Me</h1>
        <p className={styles.infoText}>
          Lorem ipsum dolor sit, amet consectetur.
        </p>
        <div className={styles.form}>
          <input
            className={styles.input}
            type="text"
            name="name"
            id="name"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className={styles.input}
            type="email"
            name="email"
            id="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <textarea
            className={styles.textarea}
            name="message"
            id="message"
            placeholder="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>
          <button className={styles.btn}>Send</button>
        </div>
        <p className={styles.emmy}>Emmy Rose</p>
        <p className={styles.emmyInfo}>Web Designer</p>
        <div className={styles.iconContainer}>
          <Icon icon={<FaFacebookF />} link="https://www.facebook.com/" />
          <Icon icon={<FaInstagram />} link="https://www.instagram.com/" />
          <Icon icon={<BsTwitterX />} link="https://x.com/" />
        </div>
      </div>
    </div>
  );
};

export default Contact;
