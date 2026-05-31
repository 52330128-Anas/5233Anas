import Card from "../components/card";
import Kunafa from "../assets/dessert1.webp";
import Crip from "../assets/dessert2.jpg";
import IceCream from "../assets/dessert3.jpg";
import Cake from "../assets/dessert4.jpg";
import "../pages/Desserts.css";
const Desserts = () => {
  return (
      <div className="desserts">
        <div>
          <Card src={Kunafa} title={"Kunafa"} price={9} />
        </div>

        <div>
          <Card src={Crip} title={"Crip"} price={4} />
        </div>
        <div>
          <Card src={IceCream} title={"Ice Cream "} price={3} />
        </div>
        <div>
          <Card src={Cake} title={"Cake"} price={2} />
        </div>
      </div>
  );
};
export default Desserts;
                                               