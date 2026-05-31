import Card from "../components/card";
import Food from "../assets/foodlogo.jpg";
import Drinks from "../assets/drinkslogo.webp";
import Desserts from "../assets/dessertslogo.jpg";
import Hookah from "../assets/hookahlogo.webp";
import "../pages/Home.css";
import { Link } from "react-router-dom";
const Home = () => {
  return (
    <div className="home">
      <div>
        <Link to={"/Food"}>
          <Card src={Food} title={"Food"} price={"in"}/>
        </Link>
      </div>
      <div>
        <Link to={"/Drinks"} >
          <Card src={Drinks} title={"Drinks"} price={"in"}/>
        </Link>
      </div>
      -
      <div>
        <Link to={"/Desserts"}>
          <Card src={Desserts} title={"Desserts"} price={"in"}/>
        </Link>
      </div>
      <div>
        <Link to={"/Hookah"}>
          <Card src={Hookah} title={"Hookah"} price={"in"}/>
        </Link>
      </div>
    </div>
  );
};
export default Home;
