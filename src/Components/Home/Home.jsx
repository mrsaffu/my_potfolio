import ServiceCard from "../Cards/ServiceCard/ServiceCard.jsx";
import style from "./Home.module.css";
import myimg from "../../assets/potfWel.png";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import myData from "../../Api/data.js";
import { Fragment } from "react";
import SkillCard from "../Cards/SkillCard/SkillCard.jsx";
import { ButtonBack } from "pure-react-carousel";
import ReachMeBtn from "../Cards/Button/ReachMeButton/ReachMeBtn.jsx";
import { useState } from "react";
import { useEffect } from "react";

const Home = () => {
  //   const myimg = new URL("../../assets/safwan.PNG", import.meta.url).href;

  // toggle devloper and a coder
  const [currentRole, setCurrentRole] = useState("");
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // -------------- 
  let [skillCard, setSkillCard] = useState(4);


  const roles = ["Developer .", "Professional Coder ."];

  const typingSpeed = 30;
  const deletingSpeed = 20;
  const pauseTime = 2000;

  useEffect(() => {
    let timer;
    if (!isDeleting && charIndex < roles[index].length) {
      timer = setTimeout(() => {
        setCurrentRole((prev) => prev + roles[index][charIndex]);
        setCharIndex((prev) => prev + 1);
      }, typingSpeed);
    } else if (isDeleting && charIndex > 0) {
      timer = setTimeout(() => {
        setCurrentRole((prev) => prev.slice(0, -1));
        setCharIndex((prev) => prev - 1);
      }, deletingSpeed);
    } else if (charIndex === roles[index].length && !isDeleting) {
      timer = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (charIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, index]);

  // ----------------------------------

  var settings = {
    dots: true,
    infinite: true,
    speed: 2000,
    slidesToShow: 3,
    slidesToScroll: 2,
  };

  return (
    <>
      {/*   -------------------- 1st Section ---------------- */}
      <div className={style.mainCont}>
        <div className={style.titleCont}>
          <p style={{ color: "#c4cfde" }}>WELCOME TO MY WORLD</p>
          <h2>
            Hi, I’m <span style={{ color: "#ff014f" }}>Safwan Ahmad</span>
          </h2>

          <h2 className={style.role}>
            a {currentRole}
            <span className={style.cursor}></span>
          </h2>

          <p>
            I use animation as a third dimension by which to simplify
            experiences and kuiding thro each and every interaction. I’m not
            adding motion just to spruce things up, but doing it in ways that.
          </p>
          {/* <button>Get Resume</button> */}

          <div className={style.reacMeButton}>
            <div className={style.card}>
              <p>Find With Me</p>
              <div className={style.box}>
                {myData.slice(0, 3).map((m) => {
                  return (
                    <Fragment key={m.id}>
                      <ReachMeBtn logo={m.findlogo} link={m.sociallink} />
                    </Fragment>
                  );
                })}
              </div>
            </div>
            <div className={style.card}>
              <p className={style.p}>best skill on</p>
              <div className={style.box}>
                {myData.slice(0, 3).map((m) => {
                  return (
                    <Fragment key={m.id}>
                      <ReachMeBtn logo={m.skilllogo} link={m.techlink} />
                    </Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        <div className={style.imgCont}>
          <img src={myimg} alt="" />
        </div>
      </div>
      {/*   ----------------- End ------------------------- */}

      {/* -------------------- Servce (2nd section) ---------- */}
      <div className={style.ServiceSec}>
        <div className={style.servCont}>
          <p> || My Services</p>
          <h1>Service Provide For My Clients.</h1>
          <div className={style.cardCont}>
            <Slider {...settings}>
              {myData.map((m) => {
                return (
                  <Fragment key={m.id}>
                    <ServiceCard
                      logo={m.logo}
                      head={m.head}
                      l1={m.l1}
                      l2={m.l2}
                      l3={m.l3}
                      l4={m.l4}
                      l5={m.l5}
                    />
                  </Fragment>
                );
              })}
            </Slider>
          </div>
        </div>
      </div>

      {/* ------------------ Skills Field Start hear (3rdSec)-------------- */}

      <div className={style.skillSec}>
        <div className={style.skillCont}>
          <div className={style.skillLeft}>
            <p> || Technical Skills</p>
            <h1>My Technical Skill Field Here.</h1>
            <button>Get Resume</button>
          </div>

          <div className={style.skilCard}>
            {/* <Slider {...settings}> */}
            {myData.slice(0, 4).map((m) => {
              return (
                <Fragment key={m.id}>
                  <SkillCard
                    skillhead={m.skillhead}
                    skillpercentage={m.skillpercentage}
                  />
                </Fragment>
              );
            })}
            {/* </Slider> */}
          </div>
        </div>
      </div>

      {/* ------------------------- features section  -------------------------- */}
      <div className={style.resumeSec}>
        <h1></h1>
      </div>
    </>
  );
};

export default Home;
