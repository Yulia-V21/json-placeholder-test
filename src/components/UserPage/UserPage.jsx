import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { fetchUserById } from "../../Services/Users";
import userImage from "./user.png";
import "./UserPage.css";

const UserPage = () => {
  const { id } = useParams();
  const [userInfo, setUserInfo] = useState({});
  useEffect(() => {
    if (id) {
      (async () => {
        const user = await fetchUserById(id);
        setUserInfo(user.data);
      })();
    }
  }, [id]);
  console.log(userInfo);
  return (
    <div className="user_page">
      <div className="user_page_card">
        <div className="user_page_card_img">
          <img src={userImage} alt="user" />
        </div>
        <div className="user_page_card_info">
          <h3>Name : {userInfo.name}</h3>
          <h4>UserName: {userInfo.username}</h4>
          <p>Email : {userInfo.email}</p>

          <p>Phone : {userInfo.phone}</p>
          <p>Web-site: {userInfo.website}</p>
          <p>{userInfo?.address?.street}</p>
        </div>
      </div>
    </div>
  );
};
export default UserPage;
// commit2