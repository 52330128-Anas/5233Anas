import Card from "../components/card";
import Burger from "../assets/food1.jpg";
import Pizza from "../assets/food2.jpg";
import Shawarma from "../assets/food3.jpg";
import Fish from "../assets/food4.png";
import "../pages/Food.css";

const Food = () => {
  return (
    <div className="food">
      <div>
        <Card src={Burger} title={"Burger"} price={7} />
      </div>
      <div>
        <Card src={Pizza} title={"Pizza"} price={7} />
      </div>
      <div>
        <Card src={Shawarma} title={"Shawarma"} price={4} />
      </div>
      <div>
        <Card src={Fish} title={"Fish"} price={10} />
      </div>
    </div>
  );
};
export default Food;
