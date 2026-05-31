import Card from "../components/card";
import Apple from "../assets/hookah1.png";
import Mint from "../assets/hookah2.png";
import Blueberry from "../assets/hookah3.png";
import Graps from "../assets/hookah4.png";
import "../pages/Hookah.css";
const Hookah = () => {
  return (
    <div className="hookah">
      <div>
        <Card src={Apple} title={"2 Apple"} price={5}/>
      </div>
      <div>
        <Card src={Mint} title={"Mint"} price={5}/>
      </div>
      <div>
        <Card src={Blueberry} title={"Blueberry"} price={5}/>
      </div>
      <div>
        <Card src={Graps} title={"Graps & Mint"} price={5}/>
      </div>
    </div>
  );
};
export default Hookah;
