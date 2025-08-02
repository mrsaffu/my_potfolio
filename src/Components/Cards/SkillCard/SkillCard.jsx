import React from "react";
import style from "./SkillCard.module.css";
const SkillCard = ({skillhead, skillpercentage}) => {
  return (
    <div className={style.sec}>
      <div className={style.top}>
        <h1>{skillhead}</h1>
        <p>{skillpercentage}%</p>
      </div>
      <progress max={100} value={skillpercentage} className={style.progress}>
        {" "}
        {skillpercentage}/100
      </progress>
    </div>
  );
};

export default SkillCard;
