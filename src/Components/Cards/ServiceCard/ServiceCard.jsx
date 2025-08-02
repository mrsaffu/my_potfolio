import styl from "./ServiceCard.module.css";
import logo1 from "../../../assets/servicCardLogo1.webp";

const ServiceCard = ({ logo, head, l1,l2,l3,l4,l5 }) => {
  // console.log(props);

  return (
    <div className={styl.mainSec}>
      <img src={logo} alt="" />
      <h1 className={styl.cHead}>{head}</h1>
      <ul>
        <li>
          <i className="fa-solid fa-angles-right"></i>
          {l1}
        </li>
        <li>
          <i className="fa-solid fa-angles-right"></i>
          {l2}
        </li>
        <li>
          <i className="fa-solid fa-angles-right"></i>
          {l3}
        </li>
        <li>
          <i className="fa-solid fa-angles-right"></i>
          {l4}
        </li>
        <li>
          <i className="fa-solid fa-angles-right"></i>
          {l5}
        </li>
      </ul>
    </div>
  );
};

export default ServiceCard;
