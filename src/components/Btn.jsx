const Btn = ({ styles, onClick, text }) => {
  return (
    <button onClick={onClick} className={styles}>
      {text}
    </button>
  );
};

export default Btn;
