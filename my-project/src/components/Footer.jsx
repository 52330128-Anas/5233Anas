import Instagram from "../assets/instagramlogo.jpg";
import Facebook from "../assets/facebooklogo.png";
import Phone from "../assets/phonelogo.jpg";
import Location from "../assets/locationlogo.jpg";
import "../components/Footer.css";
const Footer = () => {
  return (
    <footer>
      <div className="footer">
        <div>
          <img src={Phone} alt="error" />
          <p>Phone Number:</p>
          <p>+961/71 950 597</p>
          <p>+961 81 345 775</p>
        </div>
        <div>
          <p>Location:</p>
          <img src={Location} alt="error" />
        </div>
        <div>
          <p>Facebook:</p>
          <img src={Facebook} alt="" />
        </div>
        <div>
          <p>Instagram:</p>
          <img src={Instagram} alt="" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
