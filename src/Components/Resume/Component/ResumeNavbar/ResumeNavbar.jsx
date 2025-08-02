import { Link, NavLink } from "react-router-dom";
import style from "./ResumeNavbar.module.css";
const ResumeNavbar = () => {
  return (
    <div className={style.mainSec}>
      <ul>
        <li>
          <NavLink
            to="/resume/education"
            className={({ isActive }) =>
              isActive ? `${style.navLink} ${style.activeLink}` : style.navLink
            }
          >
            Education{" "}
          </NavLink>
        </li>
        <li>
          <NavLink to="/resume/project" className={({ isActive }) =>
              isActive ? `${style.navLink} ${style.activeLink}` : style.navLink
            } >Project </NavLink>
        </li>
        <li>
          <NavLink to="/resume/technicalskills"  className={({ isActive }) =>
              isActive ? `${style.navLink} ${style.activeLink}` : style.navLink
            }>Technical Skill </NavLink>
        </li>
        <li>
          <NavLink to="/resume/certificate" className={({ isActive }) =>
              isActive ? `${style.navLink} ${style.activeLink}` : style.navLink
            }>Certificate </NavLink>
        </li>
        {/* <NavLink
 to="/"
 style={({ isActive }) => {
 return isActive ? { color: "plum" } : {};
 }}
 >
 Home
</NavLink> */}
      </ul>
    </div>
  );
};

export default ResumeNavbar;
