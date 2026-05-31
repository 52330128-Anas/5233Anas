import Card from "../components/card";
import Water from "../assets/drink1.jpg";
import Ayran from "../assets/drink2.jpg";
import Cola from "../assets/drink3.jpg";
import LemonMint from "../assets/drink4.webp";
import "../pages/Drinks.css";

const Drinks = () => {
  return (
    <div className="drinks">
      <div>
        <Card src={Water} title={"Water"} price={1}/>
      </div>
      <div>
        <Card src={Ayran} title={"Ayran "} price={2}/>
      </div>
      <div>
        <Card src={Cola} title={"RC Cola"} price={2}/>
      </div>
      <div>
        <Card src={LemonMint} title={"Lemon Mint"} price={3} />
      </div>
    </div>
  );
};
export default Drinks;
