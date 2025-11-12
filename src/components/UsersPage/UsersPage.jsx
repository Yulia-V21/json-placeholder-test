import UserCard from "../UserCard/UserCard";
import { useState, useEffect } from "react";
import { fetchUsers } from "../../Services/Users";
import "./UsersPage.css";
const UsersPage = () => {
  const [usersList, setUsersList] = useState([]);
  useEffect(() => {
    (async () => {
      const users = await fetchUsers();
      setUsersList(users.data);
    })();
  }, []);
  useEffect(() => {
    console.log(usersList);
  }, [usersList]);
  return (
    <div>
      <h2 className="users_page_title">Users Page</h2>
      <div className="users_page">
        {usersList.map((item) => (
          <UserCard userName={item.username} key={item.id} userId={item.id} />
        ))}
      </div>
    </div>
  );
};
export default UsersPage;
