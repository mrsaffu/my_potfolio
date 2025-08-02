import React from 'react';
import style from "./ReachMeBtn.module.css"
const ReachMeBtn = ({logo,link}) => {
  return (
    <a  href={link}  className={style.mainSec}>
      <i className={logo}></i>
    </a>
    
  );
}

export default ReachMeBtn;
