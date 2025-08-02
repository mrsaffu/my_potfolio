import "./App.css";
import Home from "./Components/Home/Home";
import Navbar from "./Components/NavBar/Navbar";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Services from "./Components/Services/Services";
import Resume from "./Components/Resume/Resume";
import Projects from "./Components/Projects/Projects";
import Contact from "./Components/Contact/Contact";

function App() {
  return (
    <>
      <Router>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/services" element={<Services/>} />
          <Route path="/resume" element={<Resume/>}/>
          <Route path="/projects" element={<Projects/>} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/*" element={<Resume />} />

         
        </Routes>
      </Router>
    </>
  );
}

export default App;
