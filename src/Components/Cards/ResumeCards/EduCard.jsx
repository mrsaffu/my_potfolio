import React from "react";
import style from "./EduCard.module.css";
import resumeData from "../../../Api/resumeApi.js";

const EduCard = () => {
  let education = resumeData.education;
  console.log(education);

  return (
  <>
  {education.map((m)=>{
    return(
      <React.Fragment key={m.id}>
          <div className={style.mainSec}>
      <div className={style.head}>
        <h1>{m.department}</h1>
        <div className={style.percentage}>
          <p>{m.aggregate}</p>
        </div>
      </div>
      <div className={style.clgname}>
        <a href="">{m.college}</a>
        <p>
          {m.address}
        </p>
        <p className={style.session} style={{ color: "#ff014f" }}>
          {" "}
          {m.year}
        </p>
      </div>

      <span></span>

      <p>
      {m.content}
      </p>
    </div>
      </React.Fragment>
    )
  })}
  </>
  );
};

export default EduCard;
