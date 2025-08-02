import React from "react";
import style from "./Education.module.css";
import EduCard from "../../../Cards/ResumeCards/EduCard";
const Education = () => {
  return (
    <div className={style.mainSec}>
      <h1>Education Quality</h1>
      <div className={style.eduCard}>
      <EduCard />
      {/* <EduCard /> */}
      {/* <EduCard /> */}
      {/* <EduCard /> */}


      </div>

    </div>
  );
};

export default Education;
