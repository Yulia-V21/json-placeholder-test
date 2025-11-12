import { Link } from "react-router-dom";
import "./UserCard.css";

const UserCard = ({ userName, userId }) => {
  return (
    <Link className="user_card" to={`/users/${userId}`}>
      <h3 className="user_card_name">{userName}</h3>
    </Link>
  );
};
export default UserCard;
