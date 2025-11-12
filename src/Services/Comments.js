import server from "./Server";
export const fetchComments = () => server.get("/comments");
