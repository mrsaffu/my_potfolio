import style from "./CompHeader.module.css";

const CompHeader = ({text,title}) => {
  return (
    <div className={style.mainSec}>
      <p>{text}</p>
      <h1>{title}</h1>
    </div>
  );
};

export default CompHeader;
