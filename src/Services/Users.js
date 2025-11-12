import server from "./Server";
export const fetchUsers = () => server.get("/users");
export const fetchUserById = (id) => server.get(`/users/${id}`);