import "./Card.css";
const Card = ({ src, title, price }) => {
  return (
    <div className="card">
      <img src={src} alt="Error" />
      <div>
        <h3 className="card-title">{title}</h3>
        <p>Price:{price}$</p>
      </div>
    </div>
  );
};
export default Card;
