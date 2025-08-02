import CompHeader from "../Cards/ComponentHeaderCard/CompHeader";
import style from "./Resume.module.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ResumeNavbar from "./Component/ResumeNavbar/ResumeNavbar";
import Education from "./Component/Education/Education";

const Resume = () => {
  let resumeText = "7+ Years of Experience";
  let resumeTitle = "My Resume";
  return (
    <div className={style.mainSec}>
      <CompHeader text={resumeText} title={resumeTitle} />
      <ResumeNavbar />
       

      <>
        <Routes>
          <Route path="/*" element={<Education />} />
          <Route path="resume/project" element={<Education />} />
          <Route path="resume/technicalskills" element={<Education />} />
          <Route path="resume/certificate" element={<Education />} />
        </Routes>
      </>
    </div>
  );
};

export default Resume;
